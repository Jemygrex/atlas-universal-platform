# ADR 0002: Start with a modular monolith

- **Status:** Proposed
- **Date:** 2026-12-20

## Context

The initial product is early-stage and the team is small. Premature microservices add deployment, observability, networking and consistency costs before domain boundaries and usage patterns are understood.

## Decision

Start with a modular monolith with clear domain boundaries, background workers and provider adapters. Revisit service extraction when measurable operational or organisational needs justify it.

## Consequences

- One primary application deployment is initially simpler.
- Module boundaries and dependency rules must be enforced in code.
- Background processing remains asynchronous and independently scalable.
- Avoid direct cross-module database access that bypasses domain interfaces.
