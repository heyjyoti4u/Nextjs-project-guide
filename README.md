# Next.js Technical SEO, Analytics & Growth Marketing Guide

A production-ready engineering playbook and reference codebase for building fast, crawlable, conversion-focused Next.js websites wired with modern marketing tools.

## What This Guide Covers
- **Technical SEO (Next.js App Router):** Dynamic Metadata API, canonical URLs, JSON-LD (`Organization`, `FAQPage`), `sitemap.ts`, `robots.ts`, and Core Web Vitals (LCP, CLS, INP).
- **Attribution & Tracking Stack:** Persistent UTM + click-ID (`gclid`, `fbclid`) capture, unified GA4/GTM + Meta Pixel + Microsoft Clarity event dispatcher.
- **Lead-Gen Backend:** Zod-validated `/api/leads` endpoint, Supabase attribution schema, honeypot + rate-limit spam protection, and non-blocking CRM/Slack webhook forwarding.
- **Go-Live Playbook:** Canonical domain redirects, Consent Mode v2, Lighthouse CI budgets, Google Search Console, and post-launch QA.

## Structure
- `docs/` — 17-chapter step-by-step guide from marketing stack setup to go-live troubleshooting.
- `reference/web-src/` — Drop-in Next.js SEO helpers, attribution utilities, analytics dispatcher, and `LeadCaptureForm`.
- `reference/api/` — Express + Supabase lead-capture API with attribution storage and webhook triggers.

## Quick Start (Reference API)
```bash
cd reference/api
pnpm install
pnpm test
pnpm dev
