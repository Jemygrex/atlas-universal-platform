export type TenantContext = Readonly<{ organisationId: string; userId: string; role: "OWNER" | "ADMIN" | "MANAGER" | "STAFF" | "VIEWER" }>;
/**
 * Tenant context must be created by the authenticated server-side membership
 * resolver. Never construct it from an untrusted organisation ID supplied by a browser.
 */
export function assertTenantContext(context: TenantContext): TenantContext {
  if (!context.organisationId || !context.userId) throw new Error("Unauthorised tenant context");
  return context;
}
