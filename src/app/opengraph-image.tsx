import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          background: "linear-gradient(140deg, #1C166E 0%, #020208 55%)",
          padding: "72px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "linear-gradient(135deg, #6D63FB, #1C166E)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>AutoFlow.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            Automate your workflow with AutoFlow
          </div>
          <div
            style={{
              fontSize: 26,
              color: "rgba(255,255,255,0.62)",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            Connect Google Drive, Slack, Discord, and Notion in one visual
            canvas. No code required.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            fontSize: 20,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <span>Google Drive</span>
          <span>·</span>
          <span>Slack</span>
          <span>·</span>
          <span>Discord</span>
          <span>·</span>
          <span>Notion</span>
        </div>
      </div>
    ),
    size,
  );
}
