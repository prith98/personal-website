import { content } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 py-10 border-t border-rule">
      <div className="mx-auto max-w-2xl px-6 sm:px-8 flex items-center justify-between text-xs text-muted">
        <p>
          © {year} {content.name}
        </p>
        <p className="font-mono">
          Built with Next.js · Vercel
        </p>
      </div>
    </footer>
  );
}
