import Link from "next/link";
import { content } from "@/lib/content";

// Root-relative fragments rather than bare hashes: a bare `#about` resolves
// against the current document, so it goes nowhere from /work/<slug>.
const sections = [
  { href: "/work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule/60 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground"
        >
          <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
          {content.name}
        </Link>
        <ul className="hidden items-center gap-7 sm:flex">
          {sections.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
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
