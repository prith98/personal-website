# personal-website

Personal site for [Prith Jaganathan](https://github.com/prith98). Built with Next.js 16, Tailwind v4, deployed on Vercel.

## Editing content

All visible copy lives in **[`src/lib/content.ts`](src/lib/content.ts)** — bio paragraphs, project descriptions, skills, experience, contact links. Edit one file to change every word on the site.

`TODO:` markers flag the bits that still need real content (placeholder bio paragraphs, experience entries, project URLs). Project link fields set to `null` cause those buttons to hide automatically — no broken links shipped.

To add a downloadable resume, drop a PDF at `public/resume.pdf`. Set `resumeUrl: null` in `content.ts` to hide the download button.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying

This repo is set up for one-click deploy on Vercel:

1. Push to a GitHub repo (e.g. `prith98/personal-website`).
2. On Vercel, **Add New → Project → Import** that repo. Defaults are correct (framework detected as Next.js, build/install commands inferred).
3. Optional but recommended: set `NEXT_PUBLIC_SITE_URL` to the production URL (e.g. `https://prithjaganathan.com`) so OG images, sitemap, and robots use the right host.

If `NEXT_PUBLIC_SITE_URL` isn't set, the site falls back to `VERCEL_PROJECT_PRODUCTION_URL` (auto-injected by Vercel) for production, and `http://localhost:3000` locally.

## Structure

```
src/
  app/
    layout.tsx               # fonts, global metadata
    page.tsx                 # composes all sections
    globals.css              # Tailwind + theme tokens
    sitemap.ts               # /sitemap.xml
    robots.ts                # /robots.txt
    opengraph-image.tsx      # generated OG image
  components/
    Nav.tsx
    Footer.tsx
    SectionHeading.tsx
    sections/
      Hero.tsx
      About.tsx
      Projects.tsx
      Skills.tsx
      Experience.tsx
      Contact.tsx
  lib/
    content.ts               # ← edit this
    site.ts                  # site URL helper
```
