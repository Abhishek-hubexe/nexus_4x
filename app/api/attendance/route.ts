import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isLeadOrAdmin } from "@/lib/auth-api";

export async function GET() {
  try {
    if (!await isLeadOrAdmin()) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const records = await db.attendance.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            studentId: true,
            role: true,
          }
        },
        session: true,
      },
      orderBy: { timestamp: "desc" },
    });
    return NextResponse.json(records);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch attendance" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { studentId, name, sessionId } = body;

    if (!studentId || !name || !sessionId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Check or Create User
    let user = await db.user.findUnique({
      where: { studentId }
    });

    if (!user) {
      user = await db.user.create({
        data: {
          studentId,
          name,
          role: "MEMBER"
        }
      });
    }

    // 2. Check if Session exists (Mock validation for now if session doesn't exist in DB during testing)
    const session = await db.session.findUnique({
      where: { id: sessionId }
    });

    if (!session) {
      // For development purposes, if we manually typed a random session ID, we might allow it or reject it.
      // We will reject it to be strict.
      return NextResponse.json({ error: "Invalid Session ID. Session not found." }, { status: 404 });
    }

    // 3. Mark Attendance
    const existingAttendance = await db.attendance.findUnique({
      where: {
        userId_sessionId: {
          userId: user.id,
          sessionId: sessionId
        }
      }
    });

    if (existingAttendance) {
      return NextResponse.json({ error: "Attendance already marked for this session" }, { status: 400 });
    }

    const attendance = await db.attendance.create({
      data: {
        userId: user.id,
        sessionId: sessionId
      }
    });

    return NextResponse.json({ success: true, user, attendance }, { status: 201 });

  } catch (error: any) {
    console.error("Attendance API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
