import type { Metadata } from "next";
import { Archivo, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { content } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Display + every numeral on the site. The `wdth` axis is loaded so headlines
// can run slightly expanded — the scoreboard proportion — while figures stay
// at normal width so columns of numbers still line up.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const title = `${content.name} — ${content.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${content.name}`,
  },
  description: content.tagline,
  applicationName: content.name,
  authors: [{ name: content.name, url: content.contact.github }],
  creator: content.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description: content.tagline,
    siteName: content.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: content.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ground text-ink">
        <noscript>
          {/* Every reveal is progressive enhancement; without JS, show it all. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.animate-rise{opacity:1!important;animation:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
