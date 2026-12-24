# Phase 5 — Next.js marketing website architecture

## Outcome
Reusable page templates and a content model support publishing without duplicating layout or SEO logic.

## Suggested App Router structure
```text
app/
  (marketing)/
    page.tsx
    about/page.tsx
    services/[slug]/page.tsx
    solutions/[slug]/page.tsx
    pricing/page.tsx
    case-studies/[slug]/page.tsx
    blog/page.tsx
    blog/[slug]/page.tsx
    contact/page.tsx
  api/leads/route.ts
  sitemap.ts
  robots.ts
  not-found.tsx
components/
  marketing/   # Header, footer, hero, proof, features, FAQ, CTA
  content/     # Article body, author, related posts, breadcrumbs
  forms/       # Lead capture and validation states
lib/
  seo/         # Metadata, canonicals, JSON-LD
  content/     # CMS/data access and publishing rules
  analytics/   # Typed events and consent adapter
  validation/  # Server-side schemas
```

Adapt to the existing codebase; do not move files without understanding current routes and deployment.

## Core page templates
- Homepage: positioning, audience, proof, benefits, primary CTA.
- Product/service: problem, solution, capabilities, outcomes, process, proof, objections, CTA.
- Industry/use case: distinct audience needs and evidence.
- Pricing: transparent plans or clear explanation of pricing.
- Case study: customer context, challenge, approach, verified outcome, permission.
- Blog: categories, author, dates, article, related content, contextual CTA.
- Contact/demo: accessible form, privacy explanation, confirmation/failure states.

## Content model
A blog record commonly needs slug, title, summary, body, author, publishedAt, updatedAt, status, social image, categories, and SEO fields. Validate required fields before publishing. Only published and indexable records belong in public lists and sitemap.

## Rendering choices
Use Server Components by default. Use static generation or revalidation for stable content. Use Client Components only for interactions. Keep data access and secrets on the server.

## Checklist
- [ ] Templates map to real user journeys.
- [ ] Content fields are validated before publication.
- [ ] Draft/private content cannot leak into public routes.
- [ ] Metadata uses the canonical content record.
- [ ] Shared components are accessible and responsive.
- [ ] Sitemap and navigation use the published content source.
