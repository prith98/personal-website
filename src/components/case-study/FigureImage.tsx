import Image from "next/image";
import type { Figure } from "@/lib/case-studies";

const KIND_LABEL: Record<Figure["kind"], string | null> = {
  // A production screenshot needs no disclaimer — it is what it claims to be.
  screenshot: null,
  recreation: "Recreation — not a production screenshot",
  diagram: "Diagram",
};

export function FigureFrame({
  figure,
  eyebrow,
}: {
  figure: Figure;
  /** Optional override, e.g. "Before" / "After" in a comparison. */
  eyebrow?: string;
}) {
  const label = eyebrow ?? KIND_LABEL[figure.kind];

  return (
    <figure>
      {label ? (
        <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
          {label}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-rule bg-card/70">
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          className="h-auto w-full"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>

      <figcaption className="mt-2.5 text-sm leading-relaxed text-muted">
        {figure.caption}
      </figcaption>
    </figure>
  );
}

export function FigureImage({ figure }: { figure: Figure }) {
  return (
    <div className="my-8">
      <FigureFrame figure={figure} />
    </div>
  );
}
