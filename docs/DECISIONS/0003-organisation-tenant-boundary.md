# ADR 0003: Organisation is the tenant boundary

- **Status:** Proposed
- **Date:** 2026-12-20

## Context

ATLAS users may work for several businesses, and a business may have several staff members. Treating each login as a business account would make collaboration, delegated administration and enterprise support difficult.

## Decision

Model a person as a User, a workspace as an Organisation, and access as a Membership. Tenant-owned business resources belong to an Organisation, not directly to an individual User.

## Consequences

- A user can join multiple organisations without duplicate accounts.
- Each request must establish an authorised organisation context.
- Organisation membership and role checks are required for tenant resource access.
- Business profile cardinality remains an open product decision; the initial proposal is one profile per organisation until multi-entity requirements are confirmed.
