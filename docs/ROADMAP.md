# ATLAS Delivery Roadmap

**Status:** Planning baseline — Nigeria is the first controlled pilot market  
**Rule:** A milestone closes only after its acceptance gates pass and evidence is recorded.

## Milestone 001 — Product and system blueprint
- [x] Product vision and product-family outline.
- [x] Initial customer segment and MVP boundary.
- [x] System architecture principles.
- [x] Security and trust principles.
- [ ] Review open product and architecture questions with the project owner.
- [ ] Record accepted changes as decisions.

## Milestone 002 — Domain model and database design
- [x] Define entities, ownership and relationships.
- [x] Define organisation membership and role model.
- [x] Define verification case and evidence lifecycle.
- [x] Define catalogue, inventory, customer and order lifecycles.
- [x] Define audit, retention and privacy design requirements.
- [x] Document tenant-isolation strategy and RLS evaluation criteria.
- [x] Produce conceptual schema proposal and migration sequence.
- [x] Confirm Nigeria as the first pilot market, with country-configured international expansion.
- [x] Confirm one initial business profile and one storefront per organisation; keep future extension possible.
- [x] Confirm product variants, whole-unit inventory and guest plus registered checkout.
- [x] Confirm NGN as pilot currency while retaining currency codes on monetary records.
- [x] Confirm provider-agnostic authentication and manual-first business verification.
- [x] Define evidence retention as policy-configured and require RLS design/tests before production.
- [x] Approve the database domain design as the baseline for schema drafting.
- [ ] Generate and validate Prisma schema and SQL migrations in the application workspace.

## Milestone 003 — Application foundation and authentication
- Establish application workspace and tooling.
- Add configuration validation and secret-handling rules.
- Implement registration, login, logout and account recovery.
- Implement organisations, memberships and tenant context.
- Test unauthorised and cross-tenant access.
- Add CI checks.

## Milestone 004 — Business onboarding and verification
- Country and business-type configuration model.
- Business profile and secure document submission.
- Verification case state machine.
- Manual review console and audit history.
- Provider adapter only where a reliable source is available.

## Milestone 005 — Storefront generation
- Storefront profile and publishing lifecycle.
- Responsive default storefront.
- Public/private field separation.
- Preview and publish controls.
- Slug and domain strategy.

## Milestone 006 — Catalogue and inventory
- Products and services.
- Pricing and currency handling.
- Availability and stock adjustments.
- Validation and audit trail.

## Milestone 007 — Orders and customers
- Customer records with privacy controls.
- Order creation and status transitions.
- Notifications and customer-facing order information.
- Idempotency and duplicate-order prevention.

## Milestone 008 — Billing and payments
- Subscription plan and entitlement model.
- Select provider for launch jurisdiction.
- Payment intent and webhook lifecycle.
- Reconciliation, refunds and dispute procedures.
- Security and regulatory review before live processing.

## Milestone 009 — AI customer assistant
- Tenant-scoped approved knowledge sources.
- Read-only FAQ/catalogue assistance first.
- Evaluation dataset and quality thresholds.
- Human hand-off.
- Abuse and prompt-injection testing.
- Add authorised tools only with permission gates.

## Milestone 010 — Voice and messaging
- Provider and channel capability review.
- Consent, disclosure and retention design.
- Voice and messaging adapters.
- Escalation and transcript access controls.

## Milestone 011 — Business intelligence
- Metric definitions and source lineage.
- Tenant-scoped dashboards.
- Export controls and data minimisation.
- Forecasting only after sufficient reliable data exists.

## Milestone 012 — External integrations
- Integration catalogue and credential lifecycle.
- Official API permissions and app review as required.
- Webhook signing, replay protection and delivery logs.
- Per-tenant enablement and disconnect flows.

## Milestone 013 — Enterprise readiness
- Organisation controls and delegated administration.
- SSO and provisioning requirements assessment.
- Data export, retention and support commitments.
- Reliability, security and procurement evidence.

## Milestone 014 — Developer platform
- Versioned APIs and documentation.
- API keys and scoped credentials.
- Webhook subscriptions and delivery management.
- Sandbox, quotas and usage metering.

## Milestone 015 — Production launch and expansion
- Security assessment and remediation.
- Backup restoration and incident simulations.
- Load and resilience testing.
- Legal, privacy and operational readiness per launch country.
- Controlled pilot, feedback and go/no-go review.

## Standard acceptance gate

Each milestone requires agreed scope and testable criteria, working implementation or reviewed design deliverables, automated tests where applicable, manual verification notes, an appropriate security/privacy review, documentation updates, a Git commit and recorded SHA, and a list of known issues/follow-up work.
