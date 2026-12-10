import "server-only";

import { getServerEnv } from "./env.server";

/** Canonical origin for metadata, sitemap and robots. */
export function getSiteUrl(): URL {
  const env = getServerEnv();
  if (env.NEXTAUTH_URL) return new URL(env.NEXTAUTH_URL);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return new URL(vercel ? `https://${vercel}` : "http://localhost:3000");
}
