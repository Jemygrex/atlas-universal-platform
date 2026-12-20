# ADR 0001: One platform with distinct product areas

- **Status:** Proposed
- **Date:** 2026-12-20

## Context

ATLAS is intended to serve multiple business workflows and customer segments. Separate products could duplicate identity, tenant, billing and integration foundations. An undifferentiated application could become difficult to evolve.

## Decision

Organise ATLAS as one platform with distinct product areas (CORE, BUSINESS, AI, INTELLIGENCE, IDENTITY, CONNECT and DEVELOPERS) sharing common platform capabilities and explicit module boundaries.

## Consequences

- Shared identity, tenant and audit foundations require careful design.
- Product modules can evolve independently within a modular monolith initially.
- APIs and event contracts should be explicit.
- Separate deployment services may be extracted only when justified by scale, reliability or team ownership.
