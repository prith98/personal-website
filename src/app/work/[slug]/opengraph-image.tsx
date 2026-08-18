import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  // Self-hosted studies carry their own og:image meta.
  return caseStudies.filter((c) => !c.selfHosted).map((c) => ({ slug: c.slug }));
}

// The site palette, from globals.css.
const GROUND = "#eff1f4";
const INK = "#101319";
const INK_3 = "#6e7684";
const LINE = "#dde2e9";
const ACCENT = "#0e7a4a";

/** Mirrors splitDelta in ui/Stat.tsx — the space around the arrow matters. */
function splitDelta(value: string): [string, string] | null {
  const parts = value.split(/\s+(?:→|->)\s+/);
  return parts.length === 2 ? [parts[0], parts[1]] : null;
}

export default async function CaseStudyOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const delta = study ? splitDelta(study.headline.value) : null;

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
            fontSize: 21,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: INK_3,
          }}
        >
          {study ? `${study.company} · ${study.period}` : "Selected work"}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            lineHeight: 1.04,
            letterSpacing: -3,
            fontWeight: 600,
            maxWidth: 980,
          }}
        >
          {study ? study.title : "Selected work"}
        </div>

        {study ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            {/* The page divider: hairline, tick at 1/3. */}
            <div
              style={{
                display: "flex",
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

            <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                  fontSize: 66,
                  fontWeight: 600,
                  letterSpacing: -2,
                  lineHeight: 1,
                }}
              >
                {delta ? (
                  <>
                    <div style={{ display: "flex", color: INK_3 }}>
                      {delta[0]}
                    </div>
                    <div style={{ display: "flex", color: INK_3, fontSize: 40 }}>
                      →
                    </div>
                    <div style={{ display: "flex", color: ACCENT }}>
                      {delta[1]}
                    </div>
                  </>
                ) : (
                  <div style={{ display: "flex", color: ACCENT }}>
                    {study.headline.value}
                  </div>
                )}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: INK_3,
                  maxWidth: 480,
                }}
              >
                {study.headline.label}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    ),
    size,
  );
}
