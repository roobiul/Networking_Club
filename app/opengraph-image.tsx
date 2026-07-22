import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "JSTU Networking Club — Connecting People Through Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Og() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #171C24 0%, #0D1117 50%, #FF6B00 130%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(255,107,0,0.4), transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,107,0,0.25), transparent 60%)",
          }}
        />
        <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2 }}>
          JSTU Networking Club
        </div>
        <div style={{ fontSize: 38, color: "#FFB480", marginTop: 16 }}>
          Connecting People Through Technology
        </div>
        <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)", marginTop: 28 }}>
          jstu.edu.bd · Networking Club
        </div>
      </div>
    ),
    size
  );
}
