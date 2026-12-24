# Phase 12 — Email marketing and lifecycle automation

## Outcome
Subscribers and customers receive relevant communication with clear preferences and measurable outcomes.

## Lifecycle journeys
Common journeys include welcome/onboarding after signup, educational nurture for requested resources, product activation based on usage, trial reminders where expected and permitted, customer education/renewal, and appropriate re-engagement.

## Segmentation
Segment by declared interests, lifecycle stage, product use, or relevant business context. Avoid sensitive profiling and segments that cannot be explained to the user.

## Email quality
Use a recognizable sender, useful subject line, concise copy, accessible layout, and one primary CTA. Test mobile rendering and links. Make the message useful when images are disabled.

## Consent and deliverability
Use permission-based lists and honor unsubscribe/preferences promptly. Configure SPF, DKIM, and DMARC for the sending domain. Monitor bounces, complaints, and sender reputation. Do not buy lists or scrape addresses.

## Automation safety
Use idempotent event triggers. Prevent duplicate sends, suppress unsubscribed users, and stop sequences after conversion or preference changes. Keep secrets server-side and log delivery status without exposing message contents.

## Checklist
- [ ] Journeys have a clear purpose and owner.
- [ ] Segments use appropriate, explainable criteria.
- [ ] Unsubscribe and preference links work.
- [ ] SPF, DKIM, and DMARC are configured.
- [ ] Duplicate-send controls are tested.
- [ ] Outcomes matter more than open rate alone.
