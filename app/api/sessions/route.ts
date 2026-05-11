import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/auth-api";

/**
 * GET /api/sessions
 * Retrieves all sessions from the database ordered by date descending.
 * @returns {Promise<NextResponse>} JSON array of session objects.
 */
export async function GET() {
  try {
    const sessions = await db.session.findMany({
      orderBy: { date: "desc" },
    });
    return NextResponse.json(sessions);
  } catch (error) {
    console.error("[GET /api/sessions] Database error:", error);
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}

/**
 * POST /api/sessions
 * Creates a new session record.
 * @param {Request} req - The incoming HTTP request containing session details in JSON body.
 * @returns {Promise<NextResponse>} The newly created session object.
 */
export async function POST(req: Request) {
  try {
    if (!await isAdmin()) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    const { title, type, description, date, location, duration } = body;

    const session = await db.session.create({
      data: {
        title,
        type,
        description,
        date: new Date(date),
        location,
        duration: parseInt(duration),
      },
    });

    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error("Session Creation Error:", error);
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
  }
}
