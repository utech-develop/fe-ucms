/** This app only serves travellers. Staff and partners use the admin app. */
export type Role = "customer";

export type KnownPermission =
  "booking:read" | "booking:create" | "booking:update" | "booking:cancel" | "profile:update";

/** Permissions come from `GET /me`; unknown ones are kept as plain strings. */
export type Permission = KnownPermission | (string & {});

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  roles: Role[];
  permissions: Permission[];
};
