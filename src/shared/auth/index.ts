// Client-safe exports. Server helpers live in `*.server.ts` and are imported directly.
export { Can } from "./can";
export { hasPermission, type PermissionCheck } from "./permissions";
export { useCurrentUser, usePermission } from "./use-permission";
export { loginUrl, redirectToLogin } from "./client-session";
export { LOGIN_PATH, FORBIDDEN_PATH, safeCallbackUrl } from "./paths";
export type { CurrentUser, Permission, Role } from "./types";
