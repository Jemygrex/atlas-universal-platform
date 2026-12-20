# Security and Privacy Baseline

**Status:** Initial design baseline — not a completed security audit.

## Account and access security
- Use a proven authentication implementation; do not invent password cryptography.
- Enforce secure session handling, CSRF protections where applicable, rate limits and safe account recovery.
- Use least-privilege organisation roles.
- Require re-authentication or stronger verification for sensitive account actions.
- Protect administrative access with stronger controls and audit it.

## Tenant isolation
- Derive tenant context from authenticated membership, not an untrusted client parameter.
- Authorise every read and write against both the resource and its organisation.
- Test horizontal privilege escalation and cross-tenant access.
- Avoid caching private data across tenant boundaries.

## Documents and personal data
- Treat business registration documents and identity information as sensitive.
- Restrict upload type and size.
- Use private object storage and short-lived signed URLs.
- Scan and safely process uploads.
- Define purpose, retention, deletion and access-review rules.
- Redact sensitive values from logs, analytics and error reports.

## Verification integrity
- Track source, date, scope and outcome of each check.
- Do not treat an uploaded image or PDF as proof of authenticity.
- Use authoritative registries or vetted providers where available.
- Make unavailable and manual-review outcomes explicit.
- Preserve review history and appeal/resubmission pathways.

## AI and integrations
- Treat model output and retrieved content as untrusted.
- Keep secrets and unrestricted credentials out of model context.
- Authorise each tool call on the server.
- Apply tenant scope, schemas, limits and audit events to tool execution.
- Require human approval for sensitive or externally binding actions.
- Verify webhook signatures and deduplicate events.
- Apply provider-specific rate limits and permissions.

## Development and operations
- Never commit API keys, passwords, private certificates or production data.
- Validate environment variables at startup.
- Keep dependencies current and review security advisories.
- Run automated tests, static analysis and dependency checks in CI.
- Use encrypted transport and managed secret storage.
- Define backups, retention, recovery objectives and incident procedures.

## Required reviews before production
Threat model authentication, multi-tenancy, uploads, AI tools and payment flows; obtain jurisdiction-specific privacy/legal review; complete a security assessment appropriate to launch risk; and exercise backup restoration and incident response.

This is a design baseline, not a certification that the platform is secure or compliant.
