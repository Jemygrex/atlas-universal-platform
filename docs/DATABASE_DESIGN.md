# ATLAS Database Design

**Milestone:** 002 — Domain model and database design  
**Status:** Design proposal for review; not an implemented schema  
**Target database:** PostgreSQL  
**ORM candidate:** Prisma

## 1. Design goals

The first database must support one person accessing multiple business workspaces; multiple people collaborating in one business; strict tenant isolation; business onboarding and jurisdiction-specific verification; public storefronts separated from private operations; products, services, variants, stock, customers and orders; auditable changes; and future billing, AI and integrations without prematurely modelling every future feature.

The design favours a relational core, explicit ownership, stable identifiers and clear lifecycle records.

## 2. Core modelling decisions

### User versus organisation
A User is a person who can authenticate. An Organisation is the tenant/workspace that owns business resources. A user may belong to many organisations through a Membership. A business profile belongs to an organisation, not directly to the user's login.

### Tenant ownership
Every tenant-owned table must contain organisation_id directly or be reachable only through a parent row whose organisation ownership is checked in the same transaction. Prefer direct organisation_id on sensitive and frequently queried tables.

Application queries must scope by the authenticated organisation membership. A client-provided organisation ID is only a selector; it is never proof of access.

Use composite foreign keys where practical to prevent cross-tenant references. For example, a product's category reference should validate both organisation_id and category_id.

### Public and private data
Keep the private business record separate from the public storefront projection. Public queries must return only explicitly published fields. Never expose verification evidence, private contact details, internal notes, customer data or staff information through public endpoints.

### Verification is a case, not a boolean
Do not store only business.is_verified. Store verification cases, evidence metadata, checks, review decisions and status history. A displayed badge is derived from a current decision with a defined scope and validity period.

### Money and quantities
- Store monetary amounts as integer minor units plus an ISO 4217 currency code. Do not use floating point for money.
- Support currencies with different minor-unit exponents; do not assume every currency has two decimal places.
- Store quantity as integers initially unless fractional stock is a confirmed requirement.
- Snapshot product name, SKU, unit price, currency, tax treatment and variant into order items so historical orders do not change when catalogue data changes.

## 3. Conceptual relationship map

- User 1-to-many Membership; Organisation 1-to-many Membership.
- Organisation 1-to-1 BusinessProfile in the initial proposal.
- Organisation 1-to-many VerificationCase.
- VerificationCase 1-to-many Evidence, Checks, Decisions and StatusEvents.
- Organisation 1-to-many Storefront, Categories, Products, InventoryLocations, Customers, Orders and AuditEvents.
- Product 1-to-many ProductVariants.
- ProductVariant and InventoryLocation join through InventoryBalance.
- InventoryBalance 1-to-many StockMovements.
- Order 1-to-many OrderItems and OrderStatusEvents.
- Customer may be linked to many Orders; an order may have no customer record for guest checkout.

## 4. Proposed domain tables

### Identity and tenancy

#### users
- id — UUID primary key.
- email — normalised email, unique under the selected account identity policy.
- email_verified_at — nullable timestamp.
- display_name — nullable.
- status — PENDING, ACTIVE, SUSPENDED, CLOSED.
- created_at, updated_at, deleted_at.

Authentication credentials and sessions should preferably be managed by a proven authentication system. If stored internally, they require a separate security-reviewed design.

#### organisations
- id — UUID primary key.
- name — workspace name.
- slug — human-readable unique identifier with reservation rules.
- status — ACTIVE, SUSPENDED, CLOSING, CLOSED.
- created_at, updated_at, deleted_at.

#### memberships
- id — UUID primary key.
- organisation_id — FK to organisations.
- user_id — FK to users.
- role — initial role key: OWNER, ADMIN, MANAGER, STAFF, VIEWER.
- status — INVITED, ACTIVE, SUSPENDED, REVOKED.
- invited_by_user_id — nullable FK to users.
- joined_at, created_at, updated_at.
- Unique constraint on (organisation_id, user_id).

Roles are a starting set, not a complete authorisation policy. Sensitive permissions must be checked explicitly in service methods.

#### organisation_invitations
- id, organisation_id, email_normalised, role_key.
- token_hash — store only a hash of a single-use invitation token.
- expires_at, accepted_at, revoked_at.
- invited_by_user_id, created_at.

Never store raw invitation tokens.

### Business identity and onboarding

#### business_profiles
- id, organisation_id (unique FK).
- legal_name, trading_name.
- business_type — controlled internal key.
- country_code — ISO 3166-1 alpha-2.
- registration_number and tax_identifier — nullable and protected where appropriate.
- description, website_url.
- public_email, public_phone — optional and explicitly public.
- structured address fields — private by default.
- profile_status — DRAFT, READY, PUBLISHED, ARCHIVED.
- created_at, updated_at.

Verification state belongs to the verification domain, not this table.

#### verification_cases
- id, organisation_id, business_profile_id.
- jurisdiction_code, business_type_key.
- status — DRAFT, SUBMITTED, IN_REVIEW, VERIFIED, REJECTED, UNABLE_TO_VERIFY, EXPIRED, WITHDRAWN.
- submitted_at, review_started_at, completed_at, expires_at.
- created_by_user_id, created_at, updated_at.

A re-check must preserve the history of earlier decisions.

#### verification_evidence
- id, organisation_id, verification_case_id.
- evidence_type, storage_object_key, original_filename, media_type, size_bytes, checksum_sha256.
- uploaded_by_user_id, uploaded_at.
- scan_status, retention_until, deleted_at.

Store an opaque object key, not a public URL. Evidence lives in private object storage and is accessed through authorised short-lived links.

#### verification_checks
- id, organisation_id, verification_case_id.
- check_type, provider_key, protected source_reference.
- outcome — PASS, FAIL, INCONCLUSIVE, UNAVAILABLE, MANUAL_REVIEW.
- checked_at, valid_until, failure_code.
- metadata_redacted_json — allowlisted, non-sensitive provider metadata only.

#### verification_decisions
- id, organisation_id, verification_case_id.
- decision — VERIFIED, REJECTED, UNABLE_TO_VERIFY.
- scope, standard_version, reason_code.
- reviewer_user_id — nullable for authorised system decisions.
- decided_at, valid_until.

#### verification_status_events
Append-only transition history:
- id, organisation_id, verification_case_id.
- from_status, to_status, actor_type, actor_id.
- reason_code, created_at.

### Storefront and catalogue

#### storefronts
- id, organisation_id.
- slug, status — DRAFT, PUBLISHED, PAUSED, ARCHIVED.
- title, short_description, theme_key.
- published_at, created_at, updated_at.
- Unique (organisation_id, slug).

Custom domains should be separate records when introduced, with ownership verification and uniqueness rules.

#### catalog_categories
- id, organisation_id, parent_id nullable.
- name, slug, sort_order, status.
- Unique (organisation_id, slug).
- Parent category must belong to the same organisation.

#### products
- id, organisation_id, category_id nullable.
- product_type — PHYSICAL, DIGITAL, SERVICE.
- name, slug, description, status — DRAFT, ACTIVE, ARCHIVED.
- has_variants, created_at, updated_at, deleted_at.
- Unique (organisation_id, slug).

#### product_variants
- id, organisation_id, product_id.
- sku nullable, title, option_values_json.
- price_minor, currency_code, compare_at_price_minor nullable.
- track_inventory, is_active, created_at, updated_at.
- Unique (organisation_id, sku) where SKU is not null.
- Price must be non-negative; currency must be supported.

Product media should be a separate table with explicit publication state and ordering.

### Inventory

#### inventory_locations
- id, organisation_id, name, location_code, status.
- Unique (organisation_id, location_code).

#### inventory_balances
- id, organisation_id, inventory_location_id, product_variant_id.
- quantity_on_hand, quantity_reserved, updated_at.
- Unique (organisation_id, inventory_location_id, product_variant_id).
- Enforce non-negative quantities and reserved quantity not exceeding on-hand quantity unless a documented back-order model is adopted.

#### stock_movements
- id, organisation_id, inventory_balance_id.
- movement_type — RECEIPT, SALE, RESERVATION, RELEASE, ADJUSTMENT, RETURN.
- quantity_delta, reference_type, reference_id.
- reason, created_by_user_id, created_at.
- Append-only. Correct errors with compensating movements, not edits to history.

### Customers and orders

#### customers
- id, organisation_id.
- display_name, email_normalised nullable, phone_e164 nullable.
- created_at, updated_at, deleted_at.
- Do not make email or phone globally unique; one customer may buy from many businesses.
- Contact data is private and tenant-scoped.

#### orders
- id, organisation_id, customer_id nullable.
- order_number — organisation-scoped human-readable number.
- status — DRAFT, PENDING, CONFIRMED, PROCESSING, FULFILLED, CANCELLED, REFUNDED, PARTIALLY_REFUNDED.
- currency_code, subtotal_minor, discount_minor, tax_minor, shipping_minor, total_minor.
- customer_snapshot_json, shipping_address_snapshot_json, billing_address_snapshot_json.
- placed_at, created_at, updated_at.
- Unique (organisation_id, order_number).

Historical snapshots are required so old orders remain interpretable if a customer or product record changes.

#### order_items
- id, organisation_id, order_id, product_variant_id nullable.
- product_name_snapshot, sku_snapshot, variant_snapshot_json.
- quantity, unit_price_minor, currency_code, line_discount_minor, line_tax_minor, line_total_minor.
- A nullable product reference allows an order to remain readable if a product is archived or removed. Snapshot fields are authoritative for the purchase.

#### order_status_events
- id, organisation_id, order_id.
- from_status, to_status, actor_type, actor_id, note_code, created_at.
- Append-only transition history.

Payment transactions, refunds, fulfilments, shipments and tax documents are intentionally excluded from the initial commerce schema. They need separate lifecycle and reconciliation designs before payments are enabled.

### Platform support tables

#### audit_events
- id, organisation_id nullable for platform-level events.
- actor_type, actor_id, action, resource_type, resource_id.
- request_id, minimised network metadata where justified.
- before_redacted_json, after_redacted_json, created_at.
- Append-only with restricted access. Never include passwords, access tokens, full identity documents or payment secrets.

#### idempotency_records
- id, organisation_id, key, operation, request_hash.
- response_reference, status, expires_at, created_at.
- Unique (organisation_id, key, operation).
- Supports retry-safe order creation and future payment/integration actions.

#### outbox_events
- id, organisation_id nullable.
- event_type, aggregate_type, aggregate_id, payload_version, payload_json.
- created_at, published_at, attempt_count, last_error_code.
- Written in the same database transaction as the domain change. A worker publishes and retries safely.

#### country_configurations
- country_code, version, status, effective_from.
- Supported business types, required field definitions, verification pathways and supported currencies should be versioned configuration, not hard-coded assumptions in user records.
- Jurisdiction rules require legal/product review before activation.

## 5. Indexing and constraints

Initial principles:
- Primary keys on all entities.
- Index (organisation_id, created_at) for tenant-scoped chronological lists.
- Index foreign keys used for joins.
- Unique (organisation_id, slug) for storefront and product slugs.
- Unique (organisation_id, order_number) for order numbering.
- Unique (organisation_id, user_id) for memberships.
- Partial unique indexes for nullable SKUs and active domain names as appropriate.
- Index verification cases by (organisation_id, status, created_at).
- Index orders by (organisation_id, status, placed_at).
- Index stock balances by (organisation_id, inventory_location_id, product_variant_id).

Use database constraints for invariants: foreign keys, unique keys, non-negative monetary values and valid quantity relationships. Do not rely only on front-end validation.

## 6. Tenant isolation

1. Resolve the active organisation from an authenticated user's active membership.
2. Pass a typed tenant context into every tenant-owned service.
3. Require organisation_id in repository queries and writes.
4. Check ownership on nested routes and referenced records.
5. Never treat a UUID as proof of authorisation.
6. Add negative tests proving User A cannot read, update, delete or infer User B's records.
7. Audit platform-operator access to tenant data.

### PostgreSQL row-level security

Evaluate PostgreSQL RLS as defence in depth. If adopted:
- Set tenant context transaction-locally using SET LOCAL or an equivalent safe mechanism.
- Ensure connection-pool reuse cannot leak tenant context between requests.
- Use an application role that does not bypass RLS.
- Define policies for reads, inserts, updates and deletes.
- Test direct SQL access and background workers.
- Keep application permission checks; RLS does not replace them.

RLS is a design option to validate, not yet enabled.

## 7. Deletion, retention and privacy

Soft deletion is not equivalent to privacy erasure. Define separate retention periods for account data, business records, verification evidence, audit records and payment records. A deletion workflow must consider object storage, search indexes, derived data and backups under an approved retention policy. Retain only data needed for a stated purpose. Legal retention rules require review per launch jurisdiction.

## 8. Transactions and concurrency

- Create an order and its items in one transaction.
- Reserve inventory atomically using conditional updates or row locks to prevent overselling.
- Write the relevant outbox event in the same transaction as the domain change.
- Use idempotency keys for retryable create/confirm operations.
- Never call a payment provider while holding a long-running database transaction.
- Use explicit state-transition services for verification and order changes.
- Define retry and conflict behaviour for concurrent updates.

## 9. Migration sequence

1. Users, organisations, memberships and invitations.
2. Business profiles and verification cases/evidence/checks/decisions.
3. Storefronts, categories, products, variants and media.
4. Inventory locations, balances and stock movements.
5. Customers, orders, order items and order status events.
6. Audit events, idempotency records and outbox events.
7. Country configuration and seed data for the first approved launch jurisdiction.

Each stage requires migrations, constraints, fixtures, automated tests and a rollback/forward-fix plan. Never use real personal or identity data in development fixtures.

## 10. Decisions required before Prisma implementation

1. First launch country and exact supported business types.
2. Can one organisation contain multiple business profiles/legal entities?
3. Is the first release one storefront per organisation or multiple?
4. Are product variants and fractional inventory required at launch?
5. Customer model: guest checkout, registered customers or both?
6. Initial currency and tax calculation approach?
7. Authentication provider and whether credentials are stored outside ATLAS?
8. Retention requirements for verification evidence?
9. Is PostgreSQL RLS required in the first production release?
10. Which order and inventory workflows are essential for the first pilot?

The initial launch decisions are recorded in Section 11. The Prisma schema and migrations may now be drafted against this baseline, but must pass validation and tenant-isolation tests before production use.


## 11. Confirmed first-release decisions

The project owner has approved the following baseline decisions for the initial Nigeria pilot. These are scope decisions, not claims that every Nigerian regulatory or provider integration is already available.

| Area | Initial decision |
|---|---|
| First launch market | Nigeria pilot first; design country configuration for later international rollout |
| Business profile cardinality | One primary business profile per organisation in the first release |
| Storefront cardinality | One published storefront per organisation in the first release; keep identifiers and relationships extensible for future multiple storefronts |
| Product variants | Supported from the initial catalogue model |
| Inventory quantity | Whole-unit quantities initially; fractional quantities deferred |
| Checkout | Support guest checkout and registered customer checkout |
| Initial currency | NGN for the Nigeria pilot; retain ISO currency code on every monetary record to support future currencies |
| Tax | Store explicit tax amounts and tax snapshots; do not claim automated Nigerian tax calculation until rules and a qualified tax approach are reviewed |
| Authentication | Use a provider-agnostic identity integration. Persist ATLAS user identity and provider subject mapping; do not store passwords in the business-domain schema |
| Verification | Start with a reviewable manual workflow and evidence audit trail. Add CAC or other official/provider checks only after access, authority, reliability and terms are confirmed |
| Evidence retention | Configurable policy by evidence type and jurisdiction; retention duration must be approved before production collection |
| Row-level security | Require an RLS design and adversarial tests before production launch; application tenant checks remain mandatory |

### Nigeria-first onboarding notes

- Use NG as the first active country configuration and NGN as the initial commerce currency.
- Model business type and registration pathway as versioned configuration. Do not hard-code a single registration number format or assume all Nigerian businesses have the same legal form.
- Distinguish a user-provided registration number from a registry/provider-confirmed result.
- A submitted document alone must never automatically grant a verified badge.
- Record the source, timestamp, scope and validity of every external check or human decision.
- Do not make the platform dependent on an assumed public CAC API. Provider access and official verification mechanisms must be confirmed during the onboarding implementation milestone.

### What this approval does not authorise

This design approval does not authorise live collection of identity documents, production payment processing, automated legal/tax decisions, or publication of verification claims. Those require implementation, security testing and jurisdiction-specific review.
