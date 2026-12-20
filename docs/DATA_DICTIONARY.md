# ATLAS Data Dictionary — Initial Domain Vocabulary

**Status:** Draft for Milestone 002

| Term | Meaning | Ownership |
|---|---|---|
| User | An individual who can authenticate to ATLAS | Platform |
| Organisation | A tenant workspace that owns business resources | Tenant |
| Membership | A user's relationship, role and status within an organisation | Organisation |
| Business profile | Legal/trading identity and business details | Organisation |
| Verification case | A jurisdiction- and scope-specific evidence assessment | Organisation |
| Verification evidence | A private file or reference submitted for a case | Organisation |
| Verification check | A result from a registry, provider or manual review | Organisation |
| Verification decision | A recorded outcome with scope, standard and validity | Organisation |
| Storefront | A public-facing digital shop/profile | Organisation |
| Category | A tenant-owned grouping for catalogue items | Organisation |
| Product | A sellable item or service definition | Organisation |
| Variant | A specific purchasable configuration of a product | Organisation |
| Inventory location | A place or logical stock pool | Organisation |
| Inventory balance | Current quantity for a variant at a location | Organisation |
| Stock movement | An append-only explanation of a quantity change | Organisation |
| Customer | A customer record maintained by one organisation | Organisation |
| Order | A commercial request placed with an organisation | Organisation |
| Order item | A historical snapshot of an item in an order | Organisation |
| Audit event | A security- or business-relevant activity record | Platform or organisation |
| Idempotency record | A record that prevents duplicate operations on retries | Organisation |
| Outbox event | A durable event awaiting publication | Platform or organisation |
| Country configuration | Versioned settings for a jurisdiction-specific onboarding pathway | Platform |

## Naming and data conventions

- Use UUID primary keys unless a measured reason requires another strategy.
- Use organisation_id consistently for tenant ownership.
- Store UTC timestamps; localise at presentation boundaries.
- Use ISO 3166-1 alpha-2 country codes and ISO 4217 currency codes.
- Store money as integer minor units plus currency code.
- Store phone numbers in E.164 format where possible.
- Normalise email addresses for matching while preserving display form where needed.
- Use explicit, versioned status values.
- Use append-only history tables for important state transitions.
- Keep private files in object storage; store opaque object keys in PostgreSQL.
- Avoid sensitive data in free-form JSON. JSON fields must be allowlisted, validated and documented.
