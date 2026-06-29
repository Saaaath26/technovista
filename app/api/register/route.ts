import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { getEvent } from "@/data/events";

interface RegisterBody {
  eventSlug: string;
  name: string;
  email: string;
  teamName?: string;
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as RegisterBody;

  if (!body.eventSlug || !body.name || !body.email) {
    return NextResponse.json(
      { error: "eventSlug, name, and email are required." },
      { status: 400 }
    );
  }

  const event = getEvent(body.eventSlug);
  if (!event) {
    return NextResponse.json({ error: "Unknown event." }, { status: 404 });
  }

  const pool = getPool();

  if (pool) {
    try {
      const eventRow = await pool.query(`SELECT id, capacity FROM events WHERE slug = $1`, [
        body.eventSlug,
      ]);
      if (eventRow.rows.length === 0) {
        return NextResponse.json({ error: "Unknown event." }, { status: 404 });
      }
      const eventId = eventRow.rows[0].id;

      const countRow = await pool.query(
        `SELECT COUNT(*) FROM registrations WHERE event_id = $1 AND status = 'confirmed'`,
        [eventId]
      );
      const registered = parseInt(countRow.rows[0].count, 10);
      const status = registered >= eventRow.rows[0].capacity ? "waitlisted" : "confirmed";

      const inserted = await pool.query(
        `INSERT INTO registrations (event_id, full_name, email, team_name, status)
         VALUES ($1,$2,$3,$4,$5)
         ON CONFLICT (event_id, email) DO UPDATE SET full_name = EXCLUDED.full_name
         RETURNING id, status`,
        [eventId, body.name, body.email, body.teamName ?? null, status]
      );

      return NextResponse.json({
        source: "postgres",
        registration: inserted.rows[0],
      });
    } catch (err) {
      console.error(err);
      return NextResponse.json({ error: "Could not save registration." }, { status: 500 });
    }
  }

  // No database configured — acknowledge the registration without persistence.
  // Wire this up to db/schema.sql + DATABASE_URL for real persistence.
  return NextResponse.json({
    source: "dummy-data",
    registration: { status: "confirmed", note: "Not persisted — DATABASE_URL is not set." },
  });
}
