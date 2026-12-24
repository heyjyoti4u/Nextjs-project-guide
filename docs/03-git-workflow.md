# Phase 2 — Technical SEO foundations for Next.js

## Outcome
Search engines and users can discover intended pages, understand their purpose, and reach a consistent canonical URL.

## Metadata with the App Router
Set a trusted production origin in the root layout. Use the Next.js Metadata API for titles, descriptions, Open Graph, robots, and canonicals. Dynamic routes should generate metadata from the same content record used to render the page.

```ts
// FILE: app/layout.tsx
import type { Metadata } from "next";
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com");
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Brand — Value proposition", template: "%s | Brand" },
  description: "A specific, accurate summary of the website offer.",
  robots: { index: true, follow: true },
};
```

Never construct canonicals from an untrusted Host header. Canonicals should use the preferred HTTPS hostname and normally exclude tracking parameters.

## Sitemap and robots
Create app/sitemap.ts from published, canonical, indexable content only. Create app/robots.ts with deliberate crawl rules and the sitemap URL. Exclude drafts, redirects, duplicate URLs, and noindex pages. Robots.txt is not access control; protect staging with authentication or deployment controls.

## Rendering and crawlability
- Prefer Server Components for content-heavy routes.
- Keep important copy, links, metadata, and structured data in server-rendered output.
- Use static generation or revalidation for stable marketing content.
- Avoid infinite filter/search URL spaces and indexable empty result pages.
- Return correct status codes for missing content; avoid soft 404s.
- Keep internal links pointed at canonical destinations.

## Redirect hygiene
Choose one hostname and HTTPS version. Redirect old URLs directly to the closest replacement. Avoid chains, loops, and unnecessary URL variants. Preserve campaign parameters where needed, but do not let them create duplicate canonical pages.

## Checklist
- [ ] Unique title and description on each indexable route.
- [ ] Canonical origin is trusted and configured.
- [ ] Sitemap contains only published canonical pages.
- [ ] Robots rules are intentional; private pages are protected.
- [ ] Important content renders without client-only interaction.
- [ ] Redirects are one-hop and tested.
- [ ] 404 behavior returns correct status codes.
