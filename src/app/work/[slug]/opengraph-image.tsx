import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  // Self-hosted studies carry their own og:image meta.
  return caseStudies.filter((c) => !c.selfHosted).map((c) => ({ slug: c.slug }));
}

// Site palette from globals.css, not the cooler greys used by the root card.
const CREAM = "#f6f3ec";
const INK = "#1f1b16";
const TAUPE = "#837b6e";
const TERRACOTTA = "#b8472a";
const RULE = "#e6dfd3";

export default async function CaseStudyOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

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
          background: CREAM,
          color: INK,
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: TAUPE,
          }}
        >
          {study ? `${study.company} · ${study.period}` : "Selected work"}
        </div>

        <div
          style={{
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: -2,
            fontFamily: "Georgia, serif",
            maxWidth: 1000,
          }}
        >
          {study ? study.title : "Selected work"}
        </div>

        {study ? (
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              borderTop: `2px solid ${RULE}`,
              paddingTop: 32,
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontFamily: "Georgia, serif",
                color: TERRACOTTA,
                lineHeight: 1,
              }}
            >
              {study.headline.value}
            </div>
            <div
              style={{
                fontSize: 24,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: TAUPE,
              }}
            >
              {study.headline.label}
            </div>
          </div>
        ) : null}
      </div>
    ),
    size,
  );
}
