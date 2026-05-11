import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";

export const alt = "Doğukan Yalçınkaya — Software Developer & Web Design";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #0d0e10 0%, #17181c 50%, #1c1e22 100%)",
          color: "#f5f5f4",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        {/* Top: brand mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            color: "#8a8c92",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#d4ff00",
              boxShadow: "0 0 24px #d4ff00",
            }}
          />
          <span>Independent · Istanbul · 2026</span>
        </div>

        {/* Center: big name */}
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.88 }}>
          <span
            style={{
              fontSize: 156,
              fontWeight: 800,
              letterSpacing: -6,
              textTransform: "uppercase",
              color: "#f5f5f4",
            }}
          >
            Doğukan
          </span>
          <span
            style={{
              fontSize: 156,
              fontWeight: 400,
              fontStyle: "italic",
              color: "#d4d4d8",
              marginLeft: 80,
              textTransform: "lowercase",
            }}
          >
            yalçınkaya
          </span>
        </div>

        {/* Bottom: tagline + url */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: "#8a8c92",
            fontSize: 26,
          }}
        >
          <span>Software developer · Web · E-commerce · AI</span>
          <span style={{ color: "#d4ff00" }}>{SITE_HOST}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
