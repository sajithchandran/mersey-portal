# Mersey Clean Services Website

Premium frontend-only marketing website for `Mersey Clean Services`, built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- Next.js `16.0.10`
- React `19`
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Project structure

```text
app/
  about/
  contact/
  privacy/
  services/
  terms/
  why-mercey/
  globals.css
  layout.tsx
  manifest.ts
  page.tsx
  robots.ts
  sitemap.ts
components/
  button-link.tsx
  contact-panel.tsx
  container.tsx
  footer.tsx
  navbar.tsx
  page-hero.tsx
  reveal.tsx
  section-heading.tsx
content/
  site.ts
lib/
  utils.ts
public/
  brand-mark.svg
  favicon.svg
  og-image.svg
```

## Customization

Primary editing points:

- Brand copy, navigation, contact details, testimonials, service descriptions:
  [content/site.ts](/Users/sajithchandran/aira/mercey-website/content/site.ts)
- Global color tokens and Tailwind theme:
  [tailwind.config.ts](/Users/sajithchandran/aira/mercey-website/tailwind.config.ts)
- Global backgrounds, textures, and typography behavior:
  [app/globals.css](/Users/sajithchandran/aira/mercey-website/app/globals.css)
- Site metadata, shared layout, and fonts:
  [app/layout.tsx](/Users/sajithchandran/aira/mercey-website/app/layout.tsx)
- Security headers and export settings:
  [next.config.ts](/Users/sajithchandran/aira/mercey-website/next.config.ts)

## Frontend-only guardrails

- No backend code
- No API routes
- No server actions
- No database usage
- No login or signup flows
- No payment integration
- Contact flow uses direct links and client-side clipboard support only
- No analytics or tracking scripts included

## Security notes

The project includes a restrictive security-oriented setup in
[next.config.ts](/Users/sajithchandran/aira/mercey-website/next.config.ts):

- `Content-Security-Policy`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`

The codebase avoids dynamic data dependencies and remains straightforward to deploy to static-like
or edge-friendly platforms, but `output: "export"` is intentionally not forced so header-based
hardening can remain active in compatible deployments.

## Content notes

- Legal pages currently contain placeholder text and should be reviewed before launch.
- Contact email and phone values are placeholders and should be replaced with live business details.
- `metadataBase` currently uses `https://mercey.co.uk`; update it if the final production domain differs.
