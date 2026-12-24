# Phase 15 — Launch audit and troubleshooting

## Outcome
The site is ready to publish, search engines see intended pages, measurement works, and the team can diagnose common failures.

## Pre-launch technical audit
- [ ] Production origin, HTTPS, canonical host, and redirects are correct.
- [ ] Titles, descriptions, canonicals, and social metadata are unique.
- [ ] Sitemap lists only published canonical indexable pages.
- [ ] Robots directives do not accidentally block important content.
- [ ] Staging and private routes are protected.
- [ ] JSON-LD matches visible content and validates.
- [ ] Internal links, breadcrumbs, and 404 behavior work.
- [ ] Mobile layout, keyboard navigation, and forms are accessible.
- [ ] Images are optimized and dimensions reserved.
- [ ] Lighthouse and field Core Web Vitals are reviewed.

## Measurement and lead audit
- [ ] Search Console property is verified and sitemap submitted.
- [ ] Analytics page views are not duplicated.
- [ ] Conversion events fire only after confirmed outcomes.
- [ ] Consent behavior is tested for grant, deny, and withdrawal.
- [ ] No personal data is sent to analytics.
- [ ] Forms validate on the server and have spam controls.
- [ ] CRM/webhook retries and failure alerts work.
- [ ] Campaign UTMs follow the naming convention.

## Common issues

### A page is not indexed
Check whether it is published, internally linked, canonicalized to itself, allowed to crawl, and useful enough to index. Inspect the URL in Search Console. Sitemap submission does not guarantee indexing.

### Search snippet looks different
Search engines may generate titles and snippets from page content. Keep metadata accurate and page copy consistent; exact display is not guaranteed.

### Duplicate page views
Check whether automatic vendor tracking and a manual App Router listener are both active. Choose one strategy and test client navigation.

### Leads are missing in the CRM
Check server validation, provider timeouts, retries, idempotency, webhook responses, and delivery logs. Never log sensitive form payloads.

### Core Web Vitals are poor
Identify the affected metric and template. Check LCP image delivery, long JavaScript tasks for INP, and late layout shifts for CLS. Validate with field data.

### Campaign traffic has no attribution
Check UTM spelling, redirects that drop query strings, consent behavior, cross-domain journeys, and internal links overwriting original attribution.

## Ongoing maintenance
Review search and conversion performance weekly, run a technical audit monthly, refresh content when it can be materially improved, and re-test forms and tracking after major releases.

> [!TIP]
> Diagnose the smallest reproducible issue first. Record the cause, fix, and regression check so the same problem is not repeatedly rediscovered.

## Final sign-off
- [ ] Marketing owner approves positioning, content, and claims.
- [ ] Engineering owner approves technical SEO, performance, and security.
- [ ] Analytics owner verifies events, attribution, and consent.
- [ ] Sales/operations verifies lead routing and follow-up.
- [ ] Launch owner records rollback and incident contacts.
