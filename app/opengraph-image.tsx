import { ImageResponse } from "next/og";

export const alt = "Abida Afrin — Full Stack Developer & AI/ML Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
                    padding: 90, background: "linear-gradient(135deg,#0a111d 0%,#12304a 100%)", color: "#edf4fa" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#75d7cb", fontSize: 28, letterSpacing: 4 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#75d7cb", color: "#0a111d", fontSize: 40,
                        fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>A.</div>
          PORTFOLIO
        </div>
        <div style={{ fontSize: 112, fontWeight: 800, marginTop: 40, letterSpacing: -4, display: "flex" }}>
          Abida&nbsp;<span style={{ color: "#75d7cb" }}>Afrin.</span>
        </div>
        <div style={{ fontSize: 40, marginTop: 10, color: "#9aadc1", display: "flex" }}>
          Full Stack Developer / AI &amp; ML Researcher
        </div>
      </div>
    ),
    size
  );
}
