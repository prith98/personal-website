import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const { email, github, linkedin } = content.contact;

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading id="contact" label="Contact" number="07" />
      <Reveal>
        <p className="max-w-2xl font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
          Let’s build something.{" "}
          <span className="italic text-accent">Reach out</span> — I’m always happy
          to talk shop.
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <li>
            <a href={`mailto:${email}`} className="link-underline font-medium">
              {email}
            </a>
          </li>
          <li>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium"
            >
              GitHub ↗
            </a>
          </li>
          <li>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium"
            >
              LinkedIn ↗
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
