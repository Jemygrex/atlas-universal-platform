# ATLAS Application and Database Foundation

## Current foundation

- Next.js App Router, React and TypeScript application shell.
- Prisma ORM with a PostgreSQL domain schema draft covering identity, tenancy, business profiles, verification, storefronts, catalogue, inventory, customers, orders, audit events, idempotency and an outbox.
- Neon PostgreSQL project provisioned for the ATLAS pilot.
- Nigeria country configuration seeded as NG / NGN.
- Environment variable example and shared database client.
- Tenant-context guardrail helper; authentication and membership resolution are not implemented yet.
- GitHub Actions CI workflow for Prisma validation, client generation, type-checking, linting and production build.

## Database environment

The Neon project is named `atlas-platform-db`, in AWS Europe West 2 (London), PostgreSQL 17. The initial database is `atlas`. The connection string is a secret and must never be committed to Git.

For local development, copy `.env.example` to `.env.local` and populate:
- `DATABASE_URL`: pooled application connection string.
- `DIRECT_URL`: direct connection string for migrations.

The connection credentials are available from the Neon project console. Rotate them if they are ever exposed.

## Current database state

The database is reachable and reports PostgreSQL 17.12. The versioned country configuration table exists and contains the initial NG / NGN record.

The Prisma domain schema is still a draft. CI has passed Prisma validation, client generation, TypeScript, ESLint and the production build for the preceding schema revision; the expanded inventory and operational-event models are awaiting their own CI run. The validation Neon branch `atlas-schema-validation` was created from the main database branch and confirmed to contain PostgreSQL 17.12 and the NG / NGN country configuration. Do not treat either branch as production-ready or connect a live storefront until migrations, tenant constraints, RLS policies and isolation tests have passed.

## Required next implementation steps

1. Run the GitHub Actions workflow and fix all Prisma, TypeScript, lint and build failures.
2. Complete schema review and CI validation for all domain models.
3. Generate a reviewed initial migration from the validated Prisma schema, including database CHECK constraints for non-negative monetary amounts and valid inventory quantities.
4. Apply it to the isolated `atlas-schema-validation` Neon branch first; inspect generated SQL and verify the existing country configuration table is not destructively recreated.
5. Add and test organisation-scoped PostgreSQL RLS policies using a non-owner application role and transaction-local tenant context.
6. Add automated cross-tenant read/write denial, nested-reference and role-permission tests.
7. Add an authentication provider and implement server-side membership resolution.
8. Only then consider a controlled pilot.

## Security rules

- Never commit `.env.local`, database URLs, provider tokens or verification documents.
- Never trust a browser-supplied organisation ID as authorisation.
- Do not expose verification evidence through public URLs.
- Do not store passwords in ATLAS business-domain tables.
- Keep the platform closed to real sign-ups, payments and business document uploads until the relevant controls are implemented.
