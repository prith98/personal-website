import type { Comparison } from "@/lib/case-studies";
import { FigureFrame } from "./FigureImage";

export function ComparisonFigure({ comparison }: { comparison: Comparison }) {
  return (
    <section className="my-10">
      <h3 className="font-serif text-xl tracking-tight text-foreground">
        {comparison.heading}
      </h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-foreground/80">
        {comparison.note}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <FigureFrame figure={comparison.before} eyebrow="Before" />
        <FigureFrame figure={comparison.after} eyebrow="After" />
      </div>
    </section>
  );
}
