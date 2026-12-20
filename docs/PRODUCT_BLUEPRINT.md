# ATLAS Product Blueprint

**Status:** Draft — Milestone 001  
**Product codename:** ATLAS  
**Category:** Universal AI Business Infrastructure

## 1. Vision

Build a trusted, modular digital operating environment through which individuals and organisations can establish a digital business presence, manage commerce and operations, use AI assistance and connect to external business services.

The long-term ambition is infrastructure that other applications and organisations can integrate with. This is a direction, not a claim that ATLAS already has universal reach or verification authority.

## 2. Problem

Businesses often assemble their online presence and operations from disconnected tools: website builders, social accounts, product catalogues, spreadsheets, messaging inboxes, payment services and logistics providers. This can fragment customer records, cause repeated data entry and limit operational visibility.

ATLAS should progressively reduce this fragmentation through shared business data and governed integrations.

## 3. Users and launch segment

The eventual platform should support individuals, sole operators, SMEs, large companies, developers and potentially public institutions. These segments have different operational, security and regulatory requirements.

**Initial target segment:** online retailers and service businesses that need a storefront, catalogue and basic order management.

## 4. Product family

### ATLAS CORE
Accounts, organisation workspaces, memberships, roles, tenant context, audit events and common platform configuration.

### ATLAS BUSINESS
Business profiles, storefronts, products and services, pricing, inventory, customers and orders.

### ATLAS AI
Customer assistants and business agents. Agents operate within explicit permissions, maintain traceable action histories and escalate uncertain or sensitive requests.

### ATLAS INTELLIGENCE
Operational reporting, metrics and eventually forecasting. Outputs should expose time range, source data and limitations.

### ATLAS IDENTITY
Business identity records and verification workflows. A verification status records evidence source, review method, jurisdiction, scope and date. Do not imply government endorsement unless a competent authority has actually provided it.

### ATLAS CONNECT
External integrations, events, import/export and provider adapters.

### ATLAS DEVELOPERS
API credentials, documentation, webhooks, sandbox capabilities, usage controls and enterprise integration support.

## 5. Core user journey

1. A person creates an account and verifies control of an email address or another supported login method.
2. They create or join an organisation workspace.
3. They enter business information and select jurisdiction and business type.
4. The platform explains which evidence is required for the applicable verification pathway.
5. The user submits information and documents through a secure upload flow.
6. The verification case is checked through available authoritative sources or vetted providers. Unsupported jurisdictions enter a clearly labelled manual-review or unavailable state.
7. The user completes a business profile.
8. The platform creates a default digital storefront using approved profile and catalogue data.
9. The business adds products or services, prices and availability information.
10. Customers browse the storefront and use supported contact or order flows.
11. The business manages customers and orders in its workspace.
12. An AI assistant answers approved questions using current business data and performs only actions explicitly enabled for that business.

## 6. Trust and verification model

Business onboarding is not equivalent to verification. The platform should distinguish:

- **Draft:** information has not been submitted.
- **Submitted:** a verification case has been created.
- **In review:** evidence is being checked.
- **Verified:** checks met the stated standard for the stated scope and date.
- **Rejected:** checks did not meet the stated standard, with a safe explanation and resubmission or appeal path where appropriate.
- **Unable to verify:** the required source or evidence pathway is unavailable.
- **Expired / needs refresh:** a previously valid status requires re-checking.

A status is not a guarantee of product quality, solvency, legality of every transaction or future conduct.

## 7. AI operating boundaries

The assistant may answer product questions, explain published policies, help customers navigate a catalogue and provide order information to appropriately authenticated customers.

Refunds, payment changes, account-access changes, late order cancellations, legal representations, financial decisions and external commitments require configurable permission gates and, where appropriate, human approval.

The assistant must use business-approved information, avoid inventing stock/prices/delivery dates/policies, respect access controls, record tool actions, provide human escalation and be tested against prompt injection and misuse of connected tools.

## 8. International strategy

Design for international use, but launch country by country. Each launch requires documented assessment of language, currency, time zone, address formats, business verification sources, privacy and consumer-protection obligations, payment coverage, tax/invoicing, messaging consent, data transfers and support capacity.

No single global verification or payment pathway should be assumed.

## 9. Initial release boundary

The first usable release should validate:
- Secure account and organisation workspace.
- Business profile creation.
- Document submission and review tracking.
- Storefront publishing.
- Product/service catalogue.
- Basic stock tracking where applicable.
- Order capture and status management.
- Customer records.
- Basic business dashboard.
- Subscription capability foundations.
- A read-only or tightly bounded AI assistant only after data permissions are enforceable.

Payments and automated external actions should follow provider selection, reconciliation design, security controls and country-specific review.

## 10. Success measures

Establish baselines for time from account creation to published storefront, onboarding completion, self-service publishing, catalogue activation, order completion, weekly active businesses, AI resolution/escalation rates, retention and willingness to pay. Set targets after interviews and early pilots rather than inventing them in advance.
