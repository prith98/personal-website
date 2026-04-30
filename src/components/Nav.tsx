import Link from "next/link";
import { content } from "@/lib/content";

const sections = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-background/70 border-b border-rule/60">
      <nav className="mx-auto max-w-2xl px-6 sm:px-8 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight text-foreground hover:text-foreground/70 transition-colors"
        >
          {content.name}
        </Link>
        <ul className="hidden sm:flex items-center gap-6">
          {sections.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
