"use server";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validEmail = process.env.ADMIN_EMAIL || "admin@nexus.com";
  const validPassword = process.env.ADMIN_PASSWORD || "admin123";

  if (email === validEmail && password === validPassword) {
    return { success: true };
  }
  return { success: false, error: "Invalid credentials." };
}
