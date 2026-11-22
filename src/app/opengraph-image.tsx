import { ImageResponse } from "next/og";
import { company } from "@/content/company";

// Default share image for WhatsApp, Facebook, LinkedIn, X… (pages with their own image override it).
export const alt = `${company.name} — ${company.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#13235B",
        color: "#FFFFFF",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 16,
            background: "#FFFFFF",
            color: "#13235B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          {company.monogram}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{company.shortName}</div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.6)" }}>
            {`Limited · ${company.rcNumber}`}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            maxWidth: 950,
          }}
        >
          Quality goods. Solid infrastructure. One trusted partner.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 26,
            color: "rgba(255,255,255,0.75)",
          }}
        >
          <div style={{ width: 48, height: 4, borderRadius: 2, background: "#F5B800" }} />
          Trade · Construction · Energy — Abuja · Kano · Kaduna
        </div>
      </div>
    </div>,
    size,
  );
}
