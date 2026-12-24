# Phase 8 — Lead generation, forms, and CRM integration

## Outcome
A valid enquiry reaches the right team safely, with useful context and without exposing private data.

## Lead journey
Visitor submits form → server validates → spam/rate checks → lead is stored or routed → CRM/webhook receives event → confirmation shown → analytics records confirmed conversion.

## Server-side validation
Use a strict schema (for example Zod) on the server. Normalize values, limit lengths, reject unexpected fields, and never trust client-side validation alone. Add rate limiting, honeypot or equivalent abuse detection, and origin/CSRF protections appropriate to deployment.

## Data handling
Store only fields needed for the stated purpose. Keep private credentials server-only. Restrict database access with least privilege. Never send form contents, emails, phone numbers, or personal data to analytics.

Capture attribution separately from lead identity where practical. Record only allowed UTM/click identifiers and apply retention rules.

## CRM reliability
Use asynchronous forwarding with retries, idempotency, timeouts, and operational logging. Avoid blocking the visitor on slow CRM requests. Track delivery failures and provide a retry/reconciliation process.

## Confirmation and follow-up
Tell visitors what happens next without promising an unrealistic response time. Send marketing emails only when a lawful basis and appropriate preferences exist. Include working unsubscribe controls.

## Checklist
- [ ] Server schema validates all inputs.
- [ ] Rate limiting and spam controls are active.
- [ ] Secrets stay server-side.
- [ ] CRM delivery has retries and duplicate protection.
- [ ] Form errors preserve input safely.
- [ ] Privacy notice explains collection and use.
- [ ] Conversion fires only after server confirmation.
