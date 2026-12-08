# Sarwar Ahmed Sourav — Portfolio

A personal portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Motion. The visual direction combines a legal-editorial archive, architectural drafting sheets, and a computer-science sensibility — deep burgundy, ivory paper, antique gold, and blueprint linework.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Editing content

All copy, skills, projects, education, services, contact details, and links live in:

```text
data/content.ts
```

Update that file rather than editing section components for content changes.

### Projects

Project `links.source` and `links.demo` are intentionally `null` until a verified public URL exists. Replace a `null` with a URL and the corresponding button becomes active.

### Contact form

The contact form validates locally in the browser and prepares a `mailto:` draft. It does not send data to a backend. See `components/sections/Contact.tsx`.

## Social preview

`app/opengraph-image.tsx` generates the 1200 × 630 social card. For production, set the public site URL so Open Graph URLs resolve correctly:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

If it is not set, the metadata falls back to `http://localhost:3000`.

## Structure

```text
app/                 App Router layout, page, metadata, OG image, robots
components/          Header, footer, shared UI, section components, visuals
data/content.ts      Central content source
lib/cx.ts            Class-name helper
```

## Notes

- Illustrations are custom SVG schematics, not screenshots.
- No testimonials, awards, social profiles, or employment are invented.
- Planned projects are labelled as planned; the completed student build is labelled as a student build.
