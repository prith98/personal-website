import { ImageResponse } from "next/og";
import { content } from "@/lib/content";

export const alt = `${content.name} — ${content.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The site palette, from globals.css.
const GROUND = "#eff1f4";
const SURFACE = "#ffffff";
const INK = "#101319";
const INK_2 = "#565e6c";
const INK_3 = "#6e7684";
const LINE = "#dde2e9";
const ACCENT = "#0e7a4a";

/** Mirrors splitDelta in ui/Stat.tsx — the space around the arrow matters. */
function splitDelta(value: string): [string, string] | null {
  const parts = value.split(/\s+(?:→|->)\s+/);
  return parts.length === 2 ? [parts[0], parts[1]] : null;
}

/** The page divider, with the tick at the same 1/3 the meter puts it at. */
function BaselineRule() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: 1,
        background: LINE,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "33.333%",
          top: -5,
          width: 1,
          height: 11,
          background: INK_3,
        }}
      />
    </div>
  );
}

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
          padding: 72,
          background: GROUND,
          color: INK,
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 21,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: INK_3,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              borderRadius: 7,
              background: INK,
              color: SURFACE,
              fontSize: 15,
              letterSpacing: 0,
            }}
          >
            PJ
          </div>
          {content.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 86,
              lineHeight: 1.02,
              letterSpacing: -3.5,
              fontWeight: 600,
            }}
          >
            <div style={{ display: "flex" }}>{content.hero.lines[0]}</div>
            <div style={{ display: "flex", color: INK_2 }}>
              {content.hero.lines[1]}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          <BaselineRule />
          <div style={{ display: "flex", gap: 64 }}>
            {content.hero.stats.map((s) => (
              <div
                key={s.label}
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 9,
                    fontSize: 44,
                    fontWeight: 600,
                    letterSpacing: -1.5,
                    lineHeight: 1,
                  }}
                >
                  {(() => {
                    // The baseline stays muted and the result carries the
                    // accent, exactly as <Stat> renders it on the page.
                    const delta = splitDelta(s.value);
                    if (!delta) {
                      return (
                        <div style={{ display: "flex", color: ACCENT }}>
                          {s.value}
                        </div>
                      );
                    }
                    return (
                      <>
                        <div style={{ display: "flex", color: INK_3 }}>
                          {delta[0]}
                        </div>
                        <div
                          style={{ display: "flex", color: INK_3, fontSize: 28 }}
                        >
                          →
                        </div>
                        <div style={{ display: "flex", color: ACCENT }}>
                          {delta[1]}
                        </div>
                      </>
                    );
                  })()}
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: 17,
                    letterSpacing: 1.6,
                    textTransform: "uppercase",
                    color: INK_3,
                    maxWidth: 300,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
