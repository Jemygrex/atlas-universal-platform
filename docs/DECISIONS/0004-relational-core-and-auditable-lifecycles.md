# ADR 0004: Relational core with explicit lifecycle history

- **Status:** Proposed
- **Date:** 2026-12-20

## Context

Business identity, catalogue, inventory and orders have relational ownership and consistency requirements. Several workflows also require traceable decisions and state transitions.

## Decision

Use PostgreSQL as the proposed relational system of record. Represent core entities relationally and use dedicated append-only history/event tables for verification decisions, stock movements, order transitions and audit events. Use JSON only for bounded, validated extension or snapshot fields.

## Consequences

- Foreign keys and unique constraints enforce important invariants.
- Historical order and verification records remain interpretable when current profile/catalogue data changes.
- Schema migrations require review and tests.
- Final database technology and operational configuration remain subject to architecture review.
