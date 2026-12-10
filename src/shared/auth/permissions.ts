import type { JWT } from "next-auth/jwt";

import type { CurrentUser, Permission } from "./types";

export type PermissionCheck = Permission | Permission[];

export function isCustomer(user: Pick<CurrentUser, "roles"> | null | undefined): boolean {
  return Array.isArray(user?.roles) && user.roles.includes("customer");
}

export function isCustomerSession(token: JWT | null): token is JWT {
  return token?.provider === "credentials" && isCustomer(token.user);
}

/** True when the user has every permission in `required`. */
export function hasPermission(user: CurrentUser | null | undefined, required: PermissionCheck): boolean {
  if (!user) return false;
  const list = Array.isArray(required) ? required : [required];
  return list.every((permission) => user.permissions.includes(permission));
}
