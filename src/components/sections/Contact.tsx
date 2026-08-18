import Image from "next/image";
import { content } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { Action } from "@/components/ui/Action";

/**
 * The page's one dark block, and its terminal note.
 *
 * It also does the work a portfolio close should: it says what I'm looking
 * for, gives one obvious way to start, and puts a face to the name.
 */
export function Contact() {
  const { email, github, linkedin } = content.contact;

  return (
    <section id="contact" className="scroll-mt-24 pb-16 sm:pb-20">
      <div aria-hidden className="baseline-rule" />

      <div className="pt-10 sm:pt-12 lg:pt-14">
        <Reveal>
          <div className="on-ink overflow-hidden rounded-3xl bg-ink text-surface shadow-float">
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
              <div>
                <h2 className="label text-white/55">Contact</h2>

                <p className="mt-5 max-w-[18ch] font-display text-[length:var(--step-1)] font-semibold leading-[1.05] tracking-[-0.032em]">
                  Let&rsquo;s build something.
                </p>

                <p className="mt-5 max-w-[46ch] text-[length:var(--step-lead)] leading-relaxed text-white/70">
                  I&rsquo;m looking for a product engineering role where design
                  and frontend are the same job — including AI-heavy ones, where
                  the interface is the hard part. Reach out — I&rsquo;m always
                  happy to talk shop.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <Action href={`mailto:${email}`} variant="primary" onDark glyph="→">
                    {email}
                  </Action>
                  <Action href={github} variant="quiet" onDark>
                    GitHub
                  </Action>
                  <Action href={linkedin} variant="quiet" onDark>
                    LinkedIn
                  </Action>
                </div>
              </div>

              <div className="flex items-center gap-4 lg:flex-col lg:items-end lg:text-right">
                <Image
                  src="/headshot.png"
                  alt="Prith Jaganathan"
                  width={200}
                  height={200}
                  className="h-20 w-20 rounded-full object-cover object-top ring-1 ring-white/20 lg:h-32 lg:w-32"
                />
                <p className="label flex items-center gap-2 text-white/55">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-accent-on-ink"
                  />
                  {content.hero.availability}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
