import "server-only";

/**
 * Accounts that can sign in while there is no backend. Server only: the
 * passwords must never reach the browser bundle.
 */
export type MockUser = {
  id: string;
  username: string;
  password: string;
  name: string;
  email: string;
  roles: "customer"[];
  permissions: string[];
};

/** Demo account. Never a real credential. */
export const MOCK_CREDENTIALS = { username: "demo", password: "Demo@12345" } as const;

/** The only reset token the forgot-password flow issues (there is no email). */
export const MOCK_RESET_TOKEN = "mock-reset-token";

type UserStore = {
  users: MockUser[];
  /** reset token → user id */
  resetTokens: Map<string, string>;
};

function createStore(): UserStore {
  return {
    users: [
      {
        id: "u-1",
        username: MOCK_CREDENTIALS.username,
        password: MOCK_CREDENTIALS.password,
        name: "Nguyễn Văn An",
        email: "an.nguyen@example.com",
        roles: ["customer"],
        permissions: ["booking:read", "booking:create", "booking:update", "booking:cancel", "profile:update"],
      },
    ],
    resetTokens: new Map(),
  };
}

// On globalThis so the auth route and server actions share one copy, and a
// changed password survives hot reload. It resets when the server restarts.
const globalForUsers = globalThis as unknown as { __mockUsers?: UserStore };

export const mockUserStore: UserStore = (globalForUsers.__mockUsers ??= createStore());
