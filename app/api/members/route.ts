import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/auth-api";

export async function GET() {
  try {
    const members = await db.user.findMany({
      select: {
        id: true,
        name: true,
        studentId: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(members);
  } catch (error) {
    console.error("[GET /api/members] Database error:", error);
    return NextResponse.json({ error: "Failed to fetch members" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    const { name, studentId, role } = body;

    if (!name || !studentId) {
      return NextResponse.json({ error: "Name and Student ID are required" }, { status: 400 });
    }

    // Check if student already exists
    const existingUser = await db.user.findUnique({
      where: { studentId },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Student ID already exists" }, { status: 409 });
    }

    const newUser = await db.user.create({
      data: {
        name,
        studentId,
        role: role || "MEMBER",
      },
    });

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error("[POST /api/members] Error creating member:", error);
    return NextResponse.json({ error: "Failed to create member" }, { status: 500 });
  }
}
