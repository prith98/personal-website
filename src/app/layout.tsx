import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { content } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
      className={`${hanken.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <div aria-hidden className="ambient" />
        <div aria-hidden className="grain" />
        <noscript>
          {/* Ensure all content is visible if JS is unavailable */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.animate-rise{opacity:1!important;animation:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
