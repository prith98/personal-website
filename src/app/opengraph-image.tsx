import { ImageResponse } from "next/og";
import { content } from "@/lib/content";

export const alt = `${content.name} — ${content.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#fafaf9",
          color: "#18181b",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#71717a",
          }}
        >
          {content.role}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 120,
              lineHeight: 1.05,
              letterSpacing: -2,
              fontFamily: "Georgia, serif",
            }}
          >
            {content.name}
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.4,
              color: "#3f3f46",
              maxWidth: 900,
            }}
          >
            {content.tagline}
          </div>
        </div>
      </div>
    ),
    size
  );
}
