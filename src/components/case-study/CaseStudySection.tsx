/**
 * A numbered section inside a case study.
 *
 * The numbers stay here and were dropped from the home page on purpose: a case
 * study genuinely is a sequence — problem, then what I owned, then the calls I
 * made, then what it cost, then what happened — and reading it out of order
 * loses the argument. A portfolio's sections are not a sequence, so numbering
 * them would have been decoration claiming to be structure.
 */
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
    <section id={id} className="scroll-mt-24">
      <div aria-hidden className="baseline-rule" />
      <div className="grid gap-x-12 gap-y-5 pb-12 pt-9 sm:pb-16 sm:pt-11 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="label flex items-baseline gap-2 text-ink">
            <span className="tabular-nums text-ink-3">{number}</span>
            {label}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
