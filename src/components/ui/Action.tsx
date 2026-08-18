import Link from "next/link";

/**
 * Every button- or link-shaped affordance on this site renders through here.
 *
 * Before this component the site had five different treatments for the same
 * job — a filled pill, an outlined pill, an underlined link, a bare arrow
 * link, and a tag that looked clickable but was not. One component with four
 * declared variants is the fix, and it is also the thing being demonstrated:
 * a shared affordance vocabulary is what makes a set of screens feel like one
 * product.
 *
 * Per the hue law in globals.css, the accent never fills a control. The
 * primary action is ink.
 */

export type ActionVariant =
  /** The one thing to do on this screen. Ink fill. At most one per view. */
  | "primary"
  /** A real alternative to the primary. Hairline on surface. */
  | "secondary"
  /** Inline, in or beside running text. Underline carries the affordance. */
  | "quiet";

export type ActionSize = "sm" | "md";

type ActionProps = {
  href: string;
  children: React.ReactNode;
  variant?: ActionVariant;
  size?: ActionSize;
  /** Override the trailing glyph. Pass null to render none. */
  glyph?: string | null;
  /** Marks a file download; sets the ↓ glyph and opens in a new tab. */
  download?: boolean;
  /** Sitting on the ink panel. Same three variants, inverted. */
  onDark?: boolean;
  className?: string;
  "aria-label"?: string;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);
const isHash = (href: string) => href.startsWith("#") || href.includes("/#");

/**
 * The glyph states where the link goes, and the three destinations are
 * genuinely different: ↗ leaves the site, ↓ is a file, → stays here.
 */
function defaultGlyph(href: string, download?: boolean) {
  if (download) return "↓";
  if (isExternal(href)) return "↗";
  if (isHash(href)) return "↓";
  return "→";
}

const BASE =
  "group inline-flex items-center gap-2 font-medium transition-colors duration-200 whitespace-nowrap";

const VARIANT: Record<ActionVariant, string> = {
  primary:
    "rounded-full bg-ink text-surface shadow-panel hover:bg-ink-2 active:bg-ink",
  secondary:
    "rounded-full border border-line bg-surface text-ink shadow-panel hover:border-ink-3 hover:text-ink",
  quiet: "link",
};

const VARIANT_ON_DARK: Record<ActionVariant, string> = {
  primary: "rounded-full bg-surface text-ink hover:bg-white/88",
  secondary:
    "rounded-full border border-white/20 bg-white/5 text-surface hover:border-white/45 hover:bg-white/10",
  quiet: "link-invert",
};

const SIZE: Record<ActionSize, string> = {
  sm: "text-[0.8125rem] px-4 py-2",
  md: "text-[0.9375rem] px-5 py-2.5",
};

/** The glyph nudges toward wherever the link is taking you. */
const GLYPH_MOTION: Record<string, string> = {
  "↗": "group-hover:-translate-y-px group-hover:translate-x-px",
  "→": "group-hover:translate-x-0.5",
  "↓": "group-hover:translate-y-0.5",
};

export function Action({
  href,
  children,
  variant = "secondary",
  size = "md",
  glyph,
  download = false,
  onDark = false,
  className = "",
  ...rest
}: ActionProps) {
  const mark = glyph === undefined ? defaultGlyph(href, download) : glyph;
  const external = isExternal(href) || download;

  const classes = [
    BASE,
    (onDark ? VARIANT_ON_DARK : VARIANT)[variant],
    variant === "quiet" ? "" : SIZE[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const body = (
    <>
      {children}
      {mark ? (
        <span
          aria-hidden
          className={`transition-transform duration-200 ${
            GLYPH_MOTION[mark] ?? ""
          }`}
        >
          {mark}
        </span>
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {body}
      </a>
    );
  }

  // Same-page fragments stay as plain anchors so the browser's own smooth
  // scroll handles them; the router would push a history entry per click.
  if (isHash(href)) {
    return (
      <a href={href} className={classes} {...rest}>
        {body}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {body}
    </Link>
  );
}
