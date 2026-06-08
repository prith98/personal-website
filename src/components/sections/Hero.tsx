import Image from "next/image";
import { content } from "@/lib/content";

const [firstName, ...rest] = content.hero.headline.split(" ");
const lastName = rest.join(" ");

export function Hero() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="flex items-start justify-between gap-10">
        <div className="flex-1 min-w-0">
          <p
            className="animate-rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-rule bg-card/60 px-3.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {content.role}
          </p>

          <h1
            className="animate-rise font-serif text-[3.25rem] sm:text-7xl leading-[0.98] tracking-[-0.02em] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            {firstName}
            {lastName ? (
              <>
                <br />
                <span className="italic text-accent">{lastName}</span>
              </>
            ) : null}
          </h1>

          <p
            className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-foreground/80"
            style={{ animationDelay: "160ms" }}
          >
            {content.hero.sub}
          </p>

          <div
            className="animate-rise mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-medium text-background transition-colors hover:bg-accent"
            >
              View projects
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a href="#contact" className="link-underline font-medium">
              Get in touch
            </a>
          </div>
        </div>

        <div
          className="animate-rise hidden sm:block flex-shrink-0"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-2 rounded-full border border-accent/30"
            />
            <Image
              src="/headshot.png"
              alt="Prith Jaganathan"
              width={176}
              height={176}
              className="relative h-44 w-44 rounded-full object-cover object-top ring-1 ring-rule"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
