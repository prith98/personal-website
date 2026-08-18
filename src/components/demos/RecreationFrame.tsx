/**
 * The single source of the recreation disclosure.
 *
 * Every recreated interface on this site renders inside this component and
 * nowhere else, so the label cannot be forgotten, styled away, or dropped in a
 * refactor. If you are about to render a recreation outside this frame, don't.
 */
export type RecreationVariant =
  /** Work done for an employer. Carries the proprietary-assets disclaimer. */
  | "sanitized"
  /** The author's own project, rebuilt here. No IP question to answer. */
  | "rebuild";

const NOTICE: Record<RecreationVariant, { lead: string; body: string }> = {
  sanitized: {
    lead: "Sanitized recreation.",
    body: "Built from scratch for this site to illustrate flow and interaction logic. Not a production screenshot; contains no proprietary assets, designs, or data.",
  },
  rebuild: {
    lead: "Rebuilt for this site.",
    body: "A working component, not a screenshot — the original lives in the project itself. Reproduced here in this site's own design system rather than the product's.",
  },
};

export function RecreationFrame({
  caption,
  variant = "sanitized",
  children,
}: {
  caption: string;
  variant?: RecreationVariant;
  children: React.ReactNode;
}) {
  const notice = NOTICE[variant];

  return (
    <figure className="my-10 max-w-[62ch]">
      <figcaption className="mb-3 text-[0.9375rem] leading-relaxed text-ink-2">
        {caption}
      </figcaption>
      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-panel">
        <div className="flex items-start gap-2.5 border-b border-line-2 bg-sunk/50 px-4 py-3">
          <span
            aria-hidden
            className="mt-[0.35rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber"
          />
          <p className="font-mono text-[0.6875rem] leading-relaxed text-ink-3">
            <span className="uppercase tracking-[0.13em] text-ink-2">
              {notice.lead}
            </span>{" "}
            {notice.body}
          </p>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </figure>
  );
}
