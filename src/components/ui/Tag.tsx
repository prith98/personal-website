/**
 * Non-interactive metadata. Deliberately flatter and quieter than any control
 * in Action.tsx — the old site had tags that looked exactly like buttons, so
 * these carry no border radius pill, no shadow, and no hover state.
 */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="label rounded border border-line-2 bg-sunk/60 px-2 py-1 text-ink-2">
      {children}
    </li>
  );
}

export function TagList({
  items,
  className = "",
}: {
  items: readonly string[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
