# Marketing SEO & Content Growth Playbook

A practical operating guide for a Next.js website that needs organic discovery, useful content, qualified leads, and measurable growth. SEO does not guarantee rankings; results depend on relevance, competition, content quality, links, and technical health.

## 1. Strategy before keywords

Define the audience, their problem, the offer, proof, and the primary conversion (demo, lead, signup, or purchase). Map each page to one distinct search intent and one next action. Do not publish several near-identical pages to target keyword variations.

## 2. Keyword and topic mapping

Group phrases by intent and page type:

| Intent | Page type | Example |
|---|---|---|
| Informational | Guide, tutorial, glossary | how to improve website conversion |
| Commercial research | Comparison, alternatives, use cases | analytics tools for SaaS |
| Transactional | Product, service, pricing | analytics platform pricing |
| Navigational | Brand, login, support | product documentation |

For each topic record the primary query, related questions, intent, funnel stage, target URL, internal links, evidence needed, and conversion goal. Validate search demand and competition with current SEO research tools; never fabricate volume or difficulty.

Build topic clusters: one comprehensive pillar page, focused supporting articles, relevant product/service pages, and useful documentation. Link them contextually where it helps readers.

## 3. Editorial workflow

1. Research audience needs, search intent, competing formats, and unanswered questions.
2. Write a brief with a distinct angle, sources, author/reviewer, and CTA.
3. Draft for usefulness and first-hand expertise; add examples, screenshots, data, and limitations.
4. Fact-check claims, statistics, product capabilities, and links.
5. Add title, description, canonical, headings, image alt text, and eligible structured data.
6. Add contextual internal links and a relevant next step.
7. Check accessibility, mobile layout, performance, and consent-aware tracking.
8. Publish, inspect the URL in Search Console, and monitor discovery and conversions.
9. Refresh when facts change, relevance declines, or new evidence improves the page.

### Editorial quality checklist
- Does it satisfy the search intent quickly?
- Is it original, specific, accurate, and useful without filler?
- Are claims supported by reliable sources?
- Are author expertise and publication/update dates genuine?
- Does it have a distinct purpose versus other URLs?
- Is the CTA appropriate to the reader's stage?

## 4. On-page SEO

- Give every indexable page a unique, descriptive title and useful meta description.
- Use one clear H1 and a logical heading hierarchy.
- Use readable, stable URLs and a canonical URL for the preferred page.
- Use descriptive internal-link text and link to relevant next resources.
- Add descriptive alt text to meaningful images; use empty alt text for decorative images.
- Keep important content and links available in server-rendered HTML.
- Add breadcrumbs when useful for navigation.
- Avoid thin tag, filter, location, and programmatic pages with no distinct value.
- Do not keyword-stuff headings, titles, or copy.

## 5. Next.js App Router technical SEO

### Metadata
Use the Metadata API. Set metadataBase once in the root layout from a validated production origin. Generate dynamic metadata from the same content record used to render the page. Do not construct canonicals from an untrusted Host header.

Example root metadata:

    import type { Metadata } from "next";

    const siteUrl = new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
    );

    export const metadata: Metadata = {
      metadataBase: siteUrl,
      title: { default: "Brand | Value proposition", template: "%s | Brand" },
      description: "A concise and accurate website description.",
      robots: { index: true, follow: true },
    };

Use generateMetadata for dynamic routes and set canonical URLs for the preferred URL. A robots meta tag is not access control.

### Sitemap and robots
- Implement app/sitemap.ts from published, canonical, indexable records only.
- Implement app/robots.ts with intentional crawl rules and the sitemap URL.
- Exclude redirects, drafts, duplicate URLs, and noindex pages from the sitemap.
- Split large sitemaps when needed.
- Protect staging with authentication/deployment controls; robots.txt alone does not keep content private.

### URL and crawl hygiene
Choose one HTTPS hostname, normalize trailing slashes consistently, redirect old URLs directly to the closest replacement, and avoid chains/loops. Canonicals should normally exclude tracking parameters. Ensure important links, content, and metadata are rendered and crawlable. Avoid infinite filter/search URL spaces and soft 404s.

### Structured data
Use JSON-LD only when it accurately describes visible page content. Potential types include Organization, WebSite, BreadcrumbList, Article/BlogPosting, Product/Offer, and Event when eligible. Do not use FAQ schema as a ranking trick or describe hidden content. Validate with Google's Rich Results Test and Schema.org Validator. Eligibility is not a guarantee of a rich result.

## 6. Core Web Vitals and performance

- LCP: optimize the primary above-the-fold content and hero image; use next/image, correct dimensions, responsive sizes, and preload only when justified.
- INP: reduce main-thread work, expensive hydration, long tasks, and unnecessary third-party scripts.
- CLS: reserve image/video/embed dimensions and avoid late layout shifts.
- Prefer Server Components for content pages; use Client Components only for interactions.
- Use static generation or revalidation for stable marketing content.
- Monitor Lighthouse CI budgets and real-user field data; a single Lighthouse run is not the whole picture.

## 7. Analytics, attribution, and consent

Create a documented event model:

| Event | Trigger | Properties |
|---|---|---|
| page_view | Page view, including SPA navigation once | page_location, page_title |
| cta_click | Primary CTA click | cta_id, placement |
| form_start | First meaningful form interaction | form_id |
| generate_lead | Server-confirmed lead | form_id, lead_type |
| sign_up | Confirmed signup | method, plan |
| purchase | Confirmed transaction | transaction_id, value, currency |

Do not send passwords, raw form contents, email addresses, phone numbers, or other personal data to analytics. Deduplicate events and fire conversion events only after server confirmation.

Capture UTMs and approved click IDs at landing time, validate/allowlist keys, and persist only what is needed. Preserve first-touch and last-touch separately if required. Respect consent and expiry; do not overwrite original attribution during internal navigation.

Determine privacy obligations for the markets served. Use a consent management platform where needed, block non-essential tags until the required consent state exists, support withdrawal, document vendors and retention, and configure Google Consent Mode v2 when relevant. Consent Mode does not replace a consent banner or legal review.

## 8. Lead generation and lifecycle

Use short forms and ask only what is needed. Validate on the server (for example with Zod); client validation is UX only. Add rate limits, spam protection, and origin/CSRF protections appropriate to the deployment. Store only necessary data with least-privilege credentials. Forward CRM/webhook events asynchronously with retries and idempotency. Keep secrets server-only; never expose private keys through NEXT_PUBLIC variables. Provide accessible success/error states and working unsubscribe/preferences controls for marketing email.

## 9. Marketing tool stack

| Need | Tools/options | Purpose |
|---|---|---|
| Search performance | Google Search Console, Bing Webmaster Tools | Queries, indexing, sitemap |
| Analytics | GA4 or privacy-focused alternative | Acquisition and conversion measurement |
| Tag management | Google Tag Manager | Controlled tag deployment |
| Session diagnostics | Microsoft Clarity or equivalent | UX diagnosis; mask sensitive fields |
| SEO research | Ahrefs, Semrush, Screaming Frog | Keyword research and technical audits |
| Performance | Lighthouse CI, PageSpeed Insights, CrUX | Lab budgets and field metrics |
| Consent | CMP appropriate to audience/markets | Consent preferences and tag gating |
| CRM | HubSpot, Salesforce, or existing CRM | Lead routing and lifecycle |
| Email automation | Existing ESP / lifecycle platform | Permission-based nurture |
| Experimentation | Feature flags or A/B platform | Hypothesis-led CRO |
| Monitoring | Sentry or equivalent | Route and integration errors |

Start with Search Console, one analytics platform, consent management where required, performance monitoring, and the CRM already in use. Add tools only when there is an owner and defined use case.

## 10. Conversion optimization

Make the value proposition, audience, proof, and next action obvious. Test headline clarity, CTA wording/placement, proof placement, form length, and mobile usability. Define the primary metric and guardrails before testing. Do not call a winner from a small or biased sample.

## 11. Launch and operating checklist

- [ ] Production origin, canonical host, redirects, and HTTPS verified.
- [ ] Unique titles/descriptions and correct canonicals on indexable routes.
- [ ] Sitemap contains only published canonical URLs.
- [ ] No accidental noindex or staging exposure.
- [ ] Structured data matches visible content and validates.
- [ ] Mobile, accessibility, and performance checks pass.
- [ ] Consent gates non-essential tags where required.
- [ ] Events are deduplicated and contain no personal data.
- [ ] Forms, spam controls, CRM delivery, retries, and alerts tested.
- [ ] 404/500 behavior and redirects checked.
- [ ] Search Console and Bing Webmaster Tools configured.

Weekly: review indexing anomalies, broken links, conversion funnel health, top landing pages, and tracking failures. Monthly: review query/page performance, content decay, internal-link gaps, Core Web Vitals, lead quality, and experiments.

## 12. Success metrics

Track organic impressions/clicks/CTR by query and page, qualified leads or revenue from organic landing pages, landing-page conversion rate, indexation of intended canonical pages, field Core Web Vitals, and content-assisted conversions. Traffic alone is not the goal: useful discovery should create qualified outcomes and preserve user trust.
