export function SectionHeading({
  id,
  label,
}: {
  id: string;
  label: string;
}) {
  return (
    <h2
      id={id}
      className="mb-8 text-xs font-medium uppercase tracking-[0.18em] text-muted scroll-mt-24"
    >
      {label}
    </h2>
  );
}
