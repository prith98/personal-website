"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { Action } from "@/components/ui/Action";

// Root-relative fragments rather than bare hashes: a bare `#about` resolves
// against the current document, so it goes nowhere from /work/<slug>.
const SECTIONS = [
  { id: "work", href: "/#work", label: "Work" },
  { id: "approach", href: "/#approach", label: "Approach" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

/**
 * Tracks which section is on screen so the nav can say where you are.
 *
 * Only runs on the home page — the case-study routes have no such sections,
 * and a scroll-spy that highlights nothing looks broken.
 */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        // The topmost intersecting section wins, so scrolling up and down
        // through a boundary settles on the same answer both ways.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [enabled]);

  return active;
}

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const active = useActiveSection(onHome);
  // The sheet records which route it was opened on, so a route change closes
  // it by derivation rather than by a setState inside an effect.
  const [sheet, setSheet] = useState({ open: false, path: pathname });
  const open = sheet.open && sheet.path === pathname;
  const setOpen = (next: boolean) => setSheet({ open: next, path: pathname });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      // The updater form keeps this effect free of a setOpen dependency.
      if (e.key === "Escape") setSheet((s) => ({ ...s, open: false }));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[72rem] items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink"
          >
            <span
              aria-hidden
              className="grid h-6 w-6 place-items-center rounded bg-ink font-mono text-[0.625rem] font-medium text-surface"
            >
              PJ
            </span>
            <span className="hidden sm:inline">{content.name}</span>
            <span className="sm:hidden">Prith</span>
          </Link>

          {/* Where you are, in the product's own breadcrumb voice. */}
          {!onHome ? (
            <span className="label hidden truncate border-l border-line pl-3 sm:inline">
              Selected work
            </span>
          ) : null}
        </div>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((s) => {
            const current = onHome && active === s.id;
            return (
              <a
                key={s.id}
                href={s.href}
                aria-current={current ? "true" : undefined}
                className={`label rounded-full px-3 py-1.5 transition-colors ${
                  current
                    ? "bg-sunk text-ink"
                    : "text-ink-3 hover:bg-sunk/70 hover:text-ink"
                }`}
              >
                {s.label}
              </a>
            );
          })}
          {content.resumeUrl ? (
            <Action
              href={content.resumeUrl}
              variant="primary"
              size="sm"
              download
              className="ml-2"
            >
              Resume
            </Action>
          ) : null}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-sheet"
          className="label -mr-2 flex items-center gap-2 rounded-full px-3 py-2 text-ink transition-colors hover:bg-sunk md:hidden"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="grid gap-[3px]">
            <span
              className={`block h-px w-4 bg-ink transition-transform duration-200 ${
                open ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-ink transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-ink transition-transform duration-200 ${
                open ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile sheet. The old site had no mobile navigation at all. */}
      <div
        id="nav-sheet"
        hidden={!open}
        className="border-t border-line bg-ground md:hidden"
      >
        <nav aria-label="Sections" className="mx-auto max-w-[72rem] px-5 py-3">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id} className="border-b border-line-2 last:border-0">
                <a
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 font-display text-lg font-medium tracking-[-0.015em] text-ink"
                >
                  {s.label}
                  <span aria-hidden className="text-ink-3">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {content.resumeUrl ? (
            <Action
              href={content.resumeUrl}
              variant="primary"
              download
              className="mt-4 w-full justify-center"
            >
              Download resume
            </Action>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
