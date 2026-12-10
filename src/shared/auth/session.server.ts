import "server-only";

import { decode, type JWT } from "next-auth/jwt";
import { cookies } from "next/headers";

import { getServerEnv } from "@/shared/config/env.server";

import { isCustomerSession } from "./permissions";
import type { CurrentUser } from "./types";

const SESSION_COOKIES = ["__Secure-next-auth.session-token", "next-auth.session-token"];

/** Joins next-auth's chunked cookies (`name.0`, `name.1`, ...). */
function readSessionCookie(store: Awaited<ReturnType<typeof cookies>>): string | undefined {
  for (const name of SESSION_COOKIES) {
    const whole = store.get(name)?.value;
    if (whole) return whole;
    const chunks = store
      .getAll()
      .filter((cookie) => cookie.name.startsWith(`${name}.`))
      .sort((a, b) => Number(a.name.split(".").pop()) - Number(b.name.split(".").pop()));
    if (chunks.length) return chunks.map((cookie) => cookie.value).join("");
  }
  return undefined;
}

/** Reads the session cookie in Server Components and Server Actions. */
async function getSessionToken(): Promise<JWT | null> {
  const raw = readSessionCookie(await cookies());
  if (!raw) return null;
  try {
    const token = await decode({ token: raw, secret: getServerEnv().NEXTAUTH_SECRET });
    return isCustomerSession(token) ? token : null;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = await getSessionToken();
  return token?.user ?? null;
}
