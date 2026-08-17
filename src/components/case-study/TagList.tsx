export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-rule bg-background/50 px-2.5 py-0.5 font-mono text-[0.7rem] text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
