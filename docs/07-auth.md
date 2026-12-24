# Phase 6 — Structured data, accessibility, and performance

## Outcome
Pages are understandable, usable, and fast. Structured data accurately describes visible content without promising search appearance.

## JSON-LD choices
Use schema only when it matches the page: Organization, WebSite, BreadcrumbList when visible breadcrumbs exist, Article/BlogPosting for editorial content, Product/Offer for eligible product pages with accurate values, and Event for real events. Do not describe hidden or misleading content. FAQ rich-result visibility is limited; do not add FAQPage schema as a ranking tactic. Validate with Google's Rich Results Test and Schema.org Validator. Eligibility does not guarantee a rich result.

## Accessibility
Use semantic landmarks, logical headings, keyboard-operable navigation, visible focus, labeled fields, useful errors, sufficient contrast, and meaningful alt text. Test with keyboard navigation and automated checks.

## Core Web Vitals
- **LCP:** optimize main above-the-fold content and hero image; use next/image with correct dimensions and responsive sizes.
- **INP:** reduce main-thread work, long tasks, expensive hydration, and unnecessary scripts.
- **CLS:** reserve image/embed dimensions and avoid late layout shifts.

Measure representative routes with Lighthouse and monitor field data through CrUX/Search Console. A single lab score is not real-user performance.

## Third-party scripts
Load analytics, chat, pixels, and replay tools only when needed and consistent with consent. Avoid multiple tools doing the same job.

## Checklist
- [ ] JSON-LD matches visible, accurate content.
- [ ] Breadcrumbs are visible when BreadcrumbList is used.
- [ ] Keyboard navigation and focus work.
- [ ] Images and embeds reserve layout space.
- [ ] LCP, INP, and CLS are measured on key templates.
- [ ] Unnecessary scripts and heavy client bundles are removed.
