import { cookies } from "next/headers";

/**
 * Checks if the current request is authenticated as an admin.
 * Verifies the 'admin_token' cookie.
 */
export async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  const role = cookieStore.get("user_role")?.value;
  
  // In a real production app, you would verify the token cryptographically (e.g. JWT)
  // For this version, we verify the token value matches the secret set during login.
  return token === "secret_admin_token" && role === "ADMIN";
}

/**
 * Checks if the current request is authenticated as either Admin or Lead.
 */
export async function isLeadOrAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  const role = cookieStore.get("user_role")?.value;
  
  return token === "secret_admin_token" && (role === "ADMIN" || role === "LEAD");
}
