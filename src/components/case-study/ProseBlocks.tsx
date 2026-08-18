import type { Block } from "@/lib/case-studies";

export function ProseBlocks({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="space-y-10">
      {blocks.map((b) => (
        <div key={b.heading} className="max-w-[62ch]">
          <h3 className="font-display text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {b.heading}
          </h3>
          <div className="prose-body mt-3 text-[0.9375rem]">
            {b.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
