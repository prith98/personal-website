import Image from "next/image";
import { content } from "@/lib/content";

export function Hero() {
  return (
    <section className="pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="flex items-start justify-between gap-12">
        <div className="flex-1">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            {content.role}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl leading-[1.05] tracking-tight text-foreground">
            {content.hero.headline}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/80">
            {content.hero.sub}
          </p>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a
              href="#projects"
              className="text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-colors"
            >
              View projects ↓
            </a>
            <a
              href="#contact"
              className="text-muted hover:text-foreground transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="hidden sm:block flex-shrink-0">
          <Image
            src="/headshot.png"
            alt="Prith Jaganathan"
            width={160}
            height={160}
            className="rounded-full object-cover object-top w-40 h-40"
            priority
          />
        </div>
      </div>
    </section>
  );
}
