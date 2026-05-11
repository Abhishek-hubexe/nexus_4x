import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [totalMembers, totalSessions, totalAttendance] = await Promise.all([
      db.user.count(),
      db.session.count(),
      db.attendance.count(),
    ]);

    // Calculate Average Attendance
    const avgAttendance = totalSessions > 0 
      ? Math.round((totalAttendance / totalSessions)) 
      : 0;

    return NextResponse.json({
      totalMembers,
      totalSessions,
      avgAttendance,
      // For growth rate we'd need historical data, using a static mock or calculating based on time
      growthRate: "+0%" 
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
