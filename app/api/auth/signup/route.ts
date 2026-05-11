import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { name, studentId, password } = await req.json();

    if (!name || !studentId || !password) {
      return NextResponse.json({ error: "Name, Student ID, and Password are required" }, { status: 400 });
    }

    // 1. Check if the Student ID is already registered
    const existingUser = await prisma.user.findUnique({
      where: { studentId },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Student ID is already registered. Please log in." }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2. Create the new user
    const newUser = await prisma.user.create({
      data: {
        name,
        studentId,
        password: hashedPassword,
        role: "MEMBER",
      },
    });

    // 3. Authenticate the new user automatically
    const role = newUser.role;
    const redirectTo = "/journey"; // Students are redirected to the journey page
    
    const response = NextResponse.json({ success: true, role, redirectTo });
    setAuthCookies(response, role, newUser.name);
    return response;

  } catch (error) {
    console.error("Signup error:", error);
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

  response.cookies.set("admin_token", "secret_admin_token", options); // For middleware compatibility
  response.cookies.set("user_role", role, options);
  response.cookies.set("user_name", name, options);
}
