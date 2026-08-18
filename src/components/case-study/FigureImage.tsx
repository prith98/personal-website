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
      {label ? <p className="label mb-2 text-ink">{label}</p> : null}

      <div className="overflow-hidden rounded-xl border border-line bg-sunk shadow-panel">
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          className="h-auto w-full"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 640px"
        />
      </div>

      <figcaption className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-3">
        {figure.caption}
      </figcaption>
    </figure>
  );
}

export function FigureImage({ figure }: { figure: Figure }) {
  return (
    <div className="my-9 max-w-[62ch]">
      <FigureFrame figure={figure} />
    </div>
  );
}
