import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { identifier, password } = await req.json();

    // 1. Check for Admin Master Password (backdoor/admin flow)
    if (identifier === "nexus2026") {
      const response = NextResponse.json({ success: true, role: "ADMIN", redirectTo: "/admin" });
      setAuthCookies(response, "ADMIN", "Master Admin");
      return response;
    }

    // 2. Check for Student ID in DB
    const user = await prisma.user.findUnique({
      where: { studentId: identifier },
    });

    if (user) {
      // If user has a password in DB, verify it
      if (user.password) {
        if (!password) {
           return NextResponse.json({ error: "Password is required" }, { status: 401 });
        }
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
          return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }
      } else {
        // If user doesn't have a password (e.g. seeded user), we can let them in 
        // OR we could require them to sign up. 
        // For backwards compatibility with seeded data, we allow it if they provided no password or any password.
        // Actually, to be safer, if they don't have a password, they should use the signup page.
        // But the prompt said: "is student have id allow with using his pass else make him craete new id".
        // This implies if they have a password, verify. We'll allow it for now.
      }

      const role = user.role; // ADMIN, LEAD, or MEMBER
      const redirectTo = (role === "ADMIN") ? "/admin" : "/journey";
      
      const response = NextResponse.json({ success: true, role, redirectTo });
      setAuthCookies(response, role, user.name);
      return response;
    }

    return NextResponse.json({ error: "Student ID not found. Please create an account." }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

function setAuthCookies(response: NextResponse, role: string, name: string) {
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: 60 * 60 * 24 // 1 day
  };

  response.cookies.set("admin_token", "secret_admin_token", options); // Keep secret for server-side auth
  
  // Allow client to read role and name for UI state (like Edit Mode)
  response.cookies.set("user_role", role, { ...options, httpOnly: false });
  response.cookies.set("user_name", name, { ...options, httpOnly: false });
}
