# Phase 10 — UTM attribution, consent, and privacy

## Outcome
Campaign performance is measurable without losing attribution or collecting unnecessary personal data.

## UTM conventions
Use lowercase, consistent values:
- utm_source: platform or publisher.
- utm_medium: channel such as cpc, email, social, referral.
- utm_campaign: stable campaign identifier.
- utm_content: creative or placement variation.
- utm_term: paid keyword where applicable.

Maintain a shared naming sheet. Avoid spaces, inconsistent spelling, and personal information in URLs.

## Attribution storage
Capture approved UTMs and click identifiers on the landing visit. Preserve first-touch and last-touch separately if needed. Apply expiry and consent rules. Do not overwrite original source with internal navigation parameters.

## Consent-aware measurement
Determine legal requirements for audiences and markets served. Use a consent platform where required, block non-essential tags until the appropriate state exists, and make withdrawal/preferences accessible. Google Consent Mode v2 does not replace a consent interface or legal review.

## Data minimization
Never put email, phone, name, or other personal data in URLs, analytics events, or campaign parameters. Document vendors, purposes, retention, access, and deletion processes.

## QA scenarios
Test a tagged first visit, internal navigation, consent denied, consent granted, withdrawal, return visit, and successful lead. Confirm attribution and tags match policy.

## Checklist
- [ ] UTM naming convention is documented.
- [ ] First/last-touch requirements are explicit.
- [ ] Attribution expiry and storage are defined.
- [ ] Non-essential tags respect consent.
- [ ] Consent can be changed or withdrawn.
- [ ] No personal data appears in URLs or analytics.
- [ ] Vendor and retention inventory is current.
