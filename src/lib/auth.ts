import { createHash } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "anavia_admin";

export function adminPassword() {
  if (!process.env.ADMIN_PASSWORD) {
    throw new Error("ADMIN_PASSWORD must be configured before using the admin panel");
  }
  return process.env.ADMIN_PASSWORD;
}

export function adminToken() {
  return createHash("sha256").update(`anavia::${adminPassword()}`).digest("hex");
}

export async function isAdmin() {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === adminToken();
}
