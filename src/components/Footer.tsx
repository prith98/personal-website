import { content } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-rule">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-10 font-mono text-xs text-muted sm:px-8">
        <p>
          © {year} {content.name}
        </p>
        <p className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
          Next.js · Vercel
        </p>
      </div>
    </footer>
  );
}
