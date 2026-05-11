import { NextResponse } from "next/server";
import { Resend } from "resend";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const TO_EMAIL = "dogukan@dgkn.dev";
// Free Resend tier without verified domain must send from this default sender.
// User-facing replies still flow back to the visitor via Reply-To header.
const FROM_EMAIL = "Doguweb Contact <onboarding@resend.dev>";

// RFC 5322 simplified — rejects common malformed cases.
const EMAIL_REGEX =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,24}$/;

// Hard caps applied at parse time. Vercel's default body limit is 4.5MB
// for serverless; we cut the rope long before that.
const MAX_BODY_BYTES = 16 * 1024; // 16 KB total payload
const MAX_NAME_LEN = 120;
const MAX_EMAIL_LEN = 200;
const MAX_MESSAGE_LEN = 5000;
const MAX_URL_COUNT = 2; // > 2 links → almost certainly spam

// Strip control chars + null bytes. Keep newlines/tabs which are
// expected in message bodies.
const CONTROL_CHARS = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

// Sliding-window rate limit. Fails OPEN (no block) when env vars are
// missing so the site keeps working before the operator wires Upstash up.
const ratelimit =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        // Per-IP: 5 submissions per 15 min sliding window.
        limiter: Ratelimit.slidingWindow(5, "15 m"),
        prefix: "ratelimit:contact",
        analytics: true,
      })
    : null;

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "anonymous";
}

function countUrls(s: string): number {
  return (s.match(/\b(?:https?:\/\/|www\.)\S+/gi) || []).length;
}

export async function POST(req: Request) {
  // 1. Content-Type guard — reject non-JSON outright.
  const ct = req.headers.get("content-type") ?? "";
  if (!ct.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "unsupported_media_type" },
      { status: 415 },
    );
  }

  // 2. Body size guard at the bytes level (before JSON.parse).
  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return NextResponse.json({ error: "read_failed" }, { status: 400 });
  }
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "payload_too_large" }, { status: 413 });
  }

  // 3. JSON parse with safe failure.
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // 4. Sanitize: trim + strip control chars + enforce string types.
  const name = String(body.name ?? "").trim().replace(CONTROL_CHARS, "");
  const email = String(body.email ?? "").trim().replace(CONTROL_CHARS, "");
  const message = String(body.message ?? "").trim().replace(CONTROL_CHARS, "");
  const honeypot = String(body.honeypot ?? "");

  // 5. Honeypot — silent 200 so bots don't retry/learn.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  // 6. Required-field check.
  if (!name || !email || !message) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  // 7. Length caps.
  if (
    name.length > MAX_NAME_LEN ||
    email.length > MAX_EMAIL_LEN ||
    message.length > MAX_MESSAGE_LEN
  ) {
    return NextResponse.json({ error: "too_long" }, { status: 400 });
  }

  // 8. Email shape check.
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  // 9. Anti-spam: cap link count in message.
  if (countUrls(message) > MAX_URL_COUNT) {
    return NextResponse.json({ error: "too_many_links" }, { status: 400 });
  }

  // 10. Rate limit (per IP, sliding 5/15min). Skipped if Upstash not configured.
  if (ratelimit) {
    const ip = clientIp(req);
    const { success, reset, remaining } = await ratelimit.limit(ip);
    if (!success) {
      return NextResponse.json(
        { error: "rate_limited" },
        {
          status: 429,
          headers: {
            "Retry-After": Math.max(
              1,
              Math.ceil((reset - Date.now()) / 1000),
            ).toString(),
            "X-RateLimit-Remaining": remaining.toString(),
          },
        },
      );
    }
  }

  // 11. Send.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}\n\n— sent via dgkn.dev contact form`,
    });

    if (error) {
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
