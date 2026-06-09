import { ImageResponse } from "next/og";

// Site-wide social share image. Auto-wired by Next into OpenGraph + Twitter
// metadata for every route that doesn't define its own.
export const runtime = "edge";
export const alt = "Kasto — The Hotel Operating System";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #312E81 100%)",
          color: "#FFFFFF",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 34, color: "#A5B4FC", letterSpacing: 4 }}>
          &lt;kasto/&gt;
        </div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
            marginTop: 28,
            maxWidth: 900,
            letterSpacing: -2,
          }}
        >
          The Hotel Operating System
        </div>
        <div style={{ fontSize: 30, color: "#CBD5E1", marginTop: 28, maxWidth: 920 }}>
          PMS · RMS · Rate Insight · Channel Manager · Digital Marketing — for
          independent hotels in Thailand
        </div>
      </div>
    ),
    { ...size },
  );
}
