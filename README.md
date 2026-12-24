# Next.js Technical SEO, Content Marketing & Growth Playbook

A practical engineering and marketing guide for building fast, crawlable, measurable, conversion-focused websites with the Next.js App Router.

## What this repository helps you build

- **SEO foundations:** Metadata API, canonical URLs, sitemap, robots, redirects, structured data, crawlability, and indexation.
- **Content marketing:** Keyword intent maps, topic clusters, editorial workflow, content briefs, on-page SEO, and content refreshes.
- **Marketing website architecture:** Homepage, product/service pages, industry pages, pricing, case studies, blog, contact, and lead capture.
- **Analytics and attribution:** GA4/GTM event design, UTM and click-ID capture, consent-aware tags, conversion tracking, and reporting.
- **Lead generation:** Server-side validation, spam controls, attribution storage, CRM/webhook delivery, and operational safeguards.
- **Growth optimization:** Landing-page CRO, experimentation, Core Web Vitals, and launch/maintenance checklists.

## Guide map

| File | What it covers |
|---|---|
| docs/18-marketing-content-seo-playbook.md | End-to-end SEO, content strategy, analytics, marketing tools, CRO, and launch operations |
| docs/19-nextjs-marketing-implementation.md | Recommended Next.js App Router structure and implementation requirements |
| docs/20-content-brief-template.md | Reusable content brief for articles and landing pages |

The existing docs/ and reference/ material remains the implementation reference for the broader guide.

## Suggested implementation order

1. Define audience, positioning, conversion goals, and page inventory.
2. Build marketing page templates and reusable content components.
3. Implement metadata, canonical URLs, sitemap, robots, redirects, and relevant JSON-LD.
4. Publish a useful pillar-and-cluster content set with internal links.
5. Add consent-aware analytics and a documented conversion event model.
6. Add secure lead capture and CRM delivery.
7. Test accessibility, mobile UX, performance, forms, and search indexation before launch.

## Tooling principles

Start with Search Console, one analytics platform, performance monitoring, consent management where required, and the CRM already used by the business. Add SEO research, session replay, experimentation, and lifecycle automation only when there is a clear use case, owner, and privacy review.

## Important

This repository is a guide/reference, not a guarantee of search rankings. Verify current framework APIs and vendor requirements before shipping. Adapt examples to your actual domain, content model, privacy obligations, and existing application architecture.
