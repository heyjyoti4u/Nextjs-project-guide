# Next.js Marketing Website Implementation Blueprint

Adapt this structure to the existing project; do not move files blindly.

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
      marketing/ (header, footer, hero, feature-grid, testimonials, faq, CTA, lead-form)
      seo/ (JSON-LD, breadcrumbs)
    lib/
      seo/ (metadata, canonical, schema)
      analytics/ (events, consent)
      attribution/ (capture)
      validation/ (lead)
    content/
      blog/
      case-studies/

## Core marketing pages

1. Homepage: positioning, audience, benefit, proof, product/service overview, primary CTA.
2. Product/service pages: problem, solution, features, outcomes, process, proof, objections, FAQs, CTA.
3. Industry/use-case pages: distinct audience needs and evidence; avoid doorway pages made by swapping place names.
4. Pricing: transparent plans or a clear explanation of pricing.
5. Case studies: customer context, challenge, approach, measurable outcome, and permission to publish.
6. Blog/resource hub: topic clusters, author details, dates, related articles, contextual product links.
7. About/trust pages: team, expertise, contact details, policies, company information.
8. Contact/demo: accessible form, privacy explanation, confirmation state, reliable lead delivery.

## Implementation requirements

- Centralize site origin, brand name, default metadata, canonical generation, and social image defaults.
- Generate metadata from the content record for dynamic routes.
- Generate sitemap entries only for published, canonical, indexable content.
- Add JSON-LD only for schema types supported by visible page content.
- Add breadcrumbs for deep content and matching visible navigation.
- Use next/image with responsive sizing and explicit dimensions.
- Use semantic HTML, keyboard-operable controls, focus states, and accessible errors.
- Add route-level loading, error, and not-found states.
- Keep secrets server-only and validate all API input on the server.

## Analytics architecture

Use a typed event layer rather than scattering vendor calls through components. Components emit business events such as cta_click and form_start; a consent-aware adapter forwards allowed events. Track a successful lead only after the server confirms it. Prevent duplicate page views during App Router navigation.

## Lead API baseline

Validate a strict schema, normalize and length-limit fields, apply rate limits and spam controls, enforce appropriate origin/CSRF protections, store only necessary data, deduplicate submissions, forward to CRM asynchronously with retries, and log request IDs without sensitive payloads. Return safe generic errors.

## Quality gates

Run TypeScript and lint; unit-test metadata, canonical URLs, attribution parsing, validation, and event mapping; integration-test lead success/failure/rate limits; Playwright-smoke-test routes, navigation, forms, and consent; and use Lighthouse CI on representative templates. Verify links and structured data before release.

## Environment variables

Document placeholders in .env.example. Example names:

    NEXT_PUBLIC_SITE_URL=https://example.com
    NEXT_PUBLIC_GA_MEASUREMENT_ID=
    NEXT_PUBLIC_GTM_ID=
    NEXT_PUBLIC_META_PIXEL_ID=
    SUPABASE_URL=
    SUPABASE_SERVICE_ROLE_KEY=
    CRM_WEBHOOK_URL=

Only add integrations actually used. Analytics IDs and pixels should initialize through a consent-aware layer. Never commit real credentials.
