export function SectionHeading({
  id,
  label,
  number,
}: {
  id: string;
  label: string;
  number: string;
}) {
  return (
    <div className="mb-10 flex items-center gap-4 scroll-mt-24" id={id}>
      <span className="font-mono text-xs text-accent tabular-nums">{number}</span>
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-foreground/70">
        {label}
      </h2>
      <span aria-hidden className="h-px flex-1 bg-rule" />
    </div>
  );
}
