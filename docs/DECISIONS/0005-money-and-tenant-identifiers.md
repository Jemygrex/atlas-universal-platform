# ADR 0005: Tenant identifiers and monetary representation

- **Status:** Proposed
- **Date:** 2026-12-20

## Context

ATLAS is intended for multi-currency commerce and tenant-scoped records. Floating-point arithmetic is unsuitable for financial amounts, and tenant scoping must be consistent across data access.

## Decision

Use UUID identifiers for core records, include explicit organisation ownership on tenant-owned tables, and store monetary values as integer minor units paired with an ISO 4217 currency code.

## Consequences

- API and database models must carry currency alongside monetary values.
- Currency exponent handling must use a maintained currency definition, not assume every currency has two decimal places.
- Tenant-aware composite constraints and indexes should be used where appropriate.
- Conversion and foreign-exchange calculations require a separate explicit design.
