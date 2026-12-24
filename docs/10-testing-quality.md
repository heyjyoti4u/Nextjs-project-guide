# Phase 9 — GA4, Google Tag Manager, and event analytics

## Outcome
Distinguish visits, engagement, lead intent, and confirmed outcomes using a documented event model.

## Event specification
| Event | Trigger | Example properties |
|---|---|---|
| page_view | Each meaningful route view once | page_location, page_title |
| cta_click | Tracked CTA interaction | cta_id, placement |
| form_start | First meaningful form interaction | form_id |
| generate_lead | Server-confirmed lead | form_id, lead_type |
| sign_up | Confirmed account creation | method, plan |
| purchase | Confirmed transaction | transaction_id, value, currency |

Use consistent names and a shared event specification. Never send personal information or raw form contents as event parameters.

## App Router considerations
Client navigation can cause duplicate page views when automatic and manual tracking overlap. Choose one strategy, test route transitions, and ensure events fire once. Use a typed analytics adapter rather than scattering vendor calls through UI components.

## GTM governance
Limit publish permissions, use workspaces and review, document tags/triggers/variables, and remove duplicate tags. Preview before publishing. Keep test and production measurement IDs separate.

## QA and reporting
Verify event names, parameters, consent state, and deduplication in debug tools. Confirm lead events fire only after server success. Ask which landing pages produce qualified leads, where visitors abandon, and which sources create revenue—not just sessions.

## Checklist
- [ ] Event dictionary has owner and definitions.
- [ ] Page views work across App Router navigation.
- [ ] Conversion events are confirmed and deduplicated.
- [ ] No personal data enters analytics.
- [ ] GTM permissions and publishing are controlled.
- [ ] Debug/preview testing is complete.
