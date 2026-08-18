import type { Comparison } from "@/lib/case-studies";
import { FigureFrame } from "./FigureImage";

export function ComparisonFigure({ comparison }: { comparison: Comparison }) {
  return (
    <section className="my-10">
      <h3 className="font-display text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
        {comparison.heading}
      </h3>
      <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-ink-2">
        {comparison.note}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <FigureFrame figure={comparison.before} eyebrow="Before" />
        <FigureFrame figure={comparison.after} eyebrow="After" />
      </div>
    </section>
  );
}
