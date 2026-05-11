import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { password } = await req.json();
  
  if (password === "nexus2026") {
    const response = NextResponse.json({ success: true });
    response.cookies.set("admin_token", "secret_admin_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 // 1 day
    });
    response.cookies.set("user_role", "ADMIN", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24
    });
    response.cookies.set("user_name", "Master Admin", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24
    });
    return response;
  }

  return NextResponse.json({ error: "Invalid password" }, { status: 401 });
}
