export function CaseStudySection({
  number,
  label,
  id,
  children,
}: {
  number: string;
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10 sm:py-12">
      <div className="mb-6 flex scroll-mt-24 items-center gap-4" id={id}>
        <span className="font-mono text-xs text-accent tabular-nums">{number}</span>
        <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-foreground/70">
          {label}
        </h2>
        <span aria-hidden className="h-px flex-1 bg-rule" />
      </div>
      {children}
    </section>
  );
}
