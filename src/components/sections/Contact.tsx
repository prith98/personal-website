import { content } from "@/lib/content";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  const { email, github, linkedin } = content.contact;

  return (
    <section className="py-20 border-t border-rule">
      <SectionHeading id="contact" label="Contact" />
      <p className="font-serif text-3xl sm:text-4xl tracking-tight leading-tight text-foreground">
        Reach out — I’m always happy to talk shop.
      </p>
      <ul className="mt-8 space-y-2 text-foreground/85">
        <li>
          <a
            href={`mailto:${email}`}
            className="hover:text-foreground transition-colors underline underline-offset-4 decoration-foreground/20 hover:decoration-foreground"
          >
            {email}
          </a>
        </li>
        <li>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline underline-offset-4 decoration-foreground/20 hover:decoration-foreground"
          >
            GitHub ↗
          </a>
        </li>
        <li>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline underline-offset-4 decoration-foreground/20 hover:decoration-foreground"
          >
            LinkedIn ↗
          </a>
        </li>
      </ul>
    </section>
  );
}
