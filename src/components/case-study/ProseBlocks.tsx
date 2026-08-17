import type { Block } from "@/lib/case-studies";

export function ProseBlocks({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((b) => (
        <div key={b.heading} className="max-w-2xl">
          <h3 className="font-serif text-xl tracking-tight text-foreground">
            {b.heading}
          </h3>
          <div className="mt-3 space-y-3 leading-relaxed text-foreground/80">
            {b.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
