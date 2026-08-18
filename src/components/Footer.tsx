import { content } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-[72rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 sm:px-8">
        <p className="label">
          © {year} {content.name}
        </p>
        <p className="label">
          Designed and built in Next.js · Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
