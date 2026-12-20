# ADR 0006: Nigeria is the first controlled pilot market

- **Status:** Accepted
- **Date:** 2026-12-20

## Context

ATLAS is intended to become an international business platform, but onboarding, verification, tax, payments and operational requirements differ by jurisdiction. Attempting a simultaneous global launch would add avoidable regulatory and product complexity before the core workflow is validated.

## Decision

Launch the first controlled pilot in Nigeria while keeping the platform's domain model and configuration country-aware from the beginning.

Initial defaults:
- Country code: NG.
- Commerce currency: NGN.
- One primary business profile per organisation in the first release.
- One storefront per organisation in the first release, with an extensible data model.
- Product variants supported; inventory quantities are whole units initially.
- Guest and registered customer checkout both supported.
- Provider-agnostic authentication; ATLAS does not place passwords in its business-domain schema.
- Business verification starts with a documented manual-review workflow. Official registry or third-party checks are added only after access, authority, terms and reliability are confirmed.
- Evidence retention is configurable by evidence type and jurisdiction.
- PostgreSQL row-level security must be designed and adversarially tested before production launch, in addition to application-level tenant checks.

## Consequences

- Country-specific rules must be versioned configuration rather than hard-coded assumptions.
- NGN is the initial commerce currency, but monetary records retain an explicit currency code.
- Tax amounts can be recorded, but automated tax calculation is not enabled until reviewed for the pilot.
- A Nigeria pilot reduces initial scope; it does not remove the need for privacy, consumer, tax, payments and business-verification review.
- International expansion requires a separate country readiness decision and operational review.
