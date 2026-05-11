"use client";

import { useState, type FormEvent } from "react";
import { useDict } from "./DictProvider";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const dict = useDict();
  const t = dict.contact.form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, honeypot }),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="hp"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute left-[-9999px] w-px h-px opacity-0"
      />

      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          id="cf-name"
          label={t.name}
          type="text"
          value={name}
          onChange={setName}
          autoComplete="name"
          maxLength={120}
        />
        <Field
          id="cf-email"
          label={t.email}
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          maxLength={200}
        />
      </div>

      <Field
        id="cf-message"
        label={t.message}
        textarea
        value={message}
        onChange={setMessage}
        maxLength={5000}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="inline-flex items-center gap-3 rounded-full bg-fg text-bg px-6 py-3 text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? t.sending : t.send}
          {status !== "loading" && <span aria-hidden>→</span>}
        </button>

        <span className="text-eyebrow text-muted">{t.privacy}</span>
      </div>

      {status === "success" && (
        <p
          role="status"
          className="text-sm text-accent border border-accent/30 rounded-md px-4 py-3 bg-accent/5"
        >
          {t.success}
        </p>
      )}
      {status === "error" && (
        <p
          role="alert"
          className="text-sm text-warm border border-warm/30 rounded-md px-4 py-3 bg-warm/5"
        >
          {t.error}
        </p>
      )}
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  textarea?: boolean;
};

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  maxLength,
  textarea = false,
}: FieldProps) {
  const baseClass =
    "w-full bg-transparent border border-line rounded-md px-4 py-3 text-fg placeholder-muted focus:outline-none focus:border-fg transition-colors";

  return (
    <label htmlFor={id} className="block">
      <span className="text-eyebrow mb-2 block">{label}</span>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          required
          maxLength={maxLength}
          className={`${baseClass} resize-y min-h-[140px]`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          required
          maxLength={maxLength}
          className={baseClass}
        />
      )}
    </label>
  );
}
