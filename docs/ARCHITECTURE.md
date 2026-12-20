# Initial System Architecture

**Status:** Draft — Milestone 001  
**Decision posture:** Principles and boundaries are established; detailed technology and schema decisions remain open.

## 1. Architecture approach

Begin with a modular monolith and explicit module boundaries. This reduces deployment and operational complexity while preserving the option to extract services when scale, team boundaries or reliability requirements justify it.

```text
Web / Mobile clients
        |
     Edge / CDN
        |
   Application API
        |
 Authentication + tenant context
        |
  Modular application
  |       |       |       |
 Core  Business  Trust    AI
  |       |       |       |
  +-------+-------+-------+
          |
     Domain events
          |
 Background workers
          |
 External provider adapters
```

## 2. Logical modules

- Identity and access: users, sessions, organisations, memberships and roles.
- Business profile: business data, jurisdiction and public profile settings.
- Verification: cases, evidence references, provider checks, review decisions and history.
- Commerce: catalogue, pricing, inventory, customers and orders.
- Storefront: themes, published content, domain mapping and visibility.
- Billing: plans, subscriptions, entitlements and provider reconciliation.
- AI operations: assistant configuration, knowledge sources, tool permissions and hand-off.
- Integrations: provider credentials, event subscriptions, webhooks and sync jobs.
- Audit: security-relevant and business-critical activity records.

These are logical boundaries, not a commitment to separate deployments.

## 3. Multi-tenancy

A user may belong to multiple organisations. Organisation-owned records must be scoped to an organisation and accessed through validated tenant context.

- Never trust an organisation ID supplied by the browser without membership and permission checks.
- Apply tenant filtering in service/repository methods, not only in UI routes.
- Consider PostgreSQL row-level security as defence in depth after the access model is designed.
- Test cross-tenant access denial for every sensitive resource family.
- Keep platform-operator access separate, narrowly scoped and audited.

## 4. Data and storage

Use PostgreSQL for transactional records and private object storage for documents and media. Use short-lived signed upload/download URLs with constrained permissions. Background jobs can handle malware scanning, metadata extraction and provider requests.

Do not expose private document contents in storefront assets, logs, analytics events or model prompts without a documented purpose and suitable controls. Define retention and deletion policies.

## 5. Integration boundaries

Each provider adapter should normalise internal request/response models and implement timeouts, retries, idempotency where applicable, credential isolation, webhook signature verification, event deduplication and provider health visibility.

Confirm official API permissions and platform review requirements before committing to social-platform capabilities.

## 6. AI and tool execution

AI model calls pass through an application-owned interface. Model output is untrusted input. Tool execution is server-side and permission checked. The model must not receive unrestricted database, payment or account credentials.

Each tool needs a narrow schema, tenant context, permission check, audit event and safe error response. Use retrieval only from tenant-authorised business data. Sensitive actions require policy gates and, where appropriate, human approval.

## 7. Reliability and operations

Before production, provide structured logs with sensitive data redacted, request correlation IDs, error/latency monitoring, backups and restore drills, queue retry/dead-letter handling, rate limiting, abuse controls, health checks, rollback procedures and incident response documentation.

## 8. Candidate technology stack

Provisional choices to validate:
| Layer | Candidate |
|---|---|
| Web application | Next.js, React, TypeScript |
| API and domain services | TypeScript modular application |
| Database | PostgreSQL |
| Data access | Prisma, subject to schema and transaction requirements |
| File storage | S3-compatible object storage such as Cloudflare R2 |
| Hosting | Vercel or Cloudflare, selected per workload compatibility |
| Jobs | Durable queue/worker platform |
| AI | Provider abstraction with explicit tool execution |
| Interfaces | REST API initially; webhooks for outbound events |

Compare cost, region availability, runtime compatibility, observability, backup support, data location and operational burden before locking choices.

## 9. Open architecture questions

1. First launch jurisdiction and business types.
2. Verification sources and manual-review operations.
3. Storefront tenancy: paths, subdomains or custom domains.
4. Initial payment provider and settlement countries.
5. Authentication method and account-recovery policy.
6. Organisation role matrix.
7. Data retention and deletion schedules.
8. Initial support and dispute workflow.
9. Hosting and background-job provider.
10. AI provider, data-processing terms and evaluation plan.


## 9. Initial launch geography

The first controlled pilot is Nigeria. Country-specific onboarding and verification behaviour must be driven by versioned configuration, not scattered country conditionals. The initial configuration uses country code NG and the initial commerce currency is NGN.

Nigeria-first does not mean Nigeria-only architecture. Country, currency, locale, business type, verification pathway, tax treatment and payment provider must remain explicit and extensible. External registry and payment integrations are enabled only after their official access requirements and operational reliability have been confirmed.
