import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { getEvent } from "@/data/events";

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const pool = getPool();

  if (pool) {
    const { rows } = await pool.query(
      `SELECT e.*, v.name AS venue_name, v.image_url AS venue_image
       FROM events e JOIN venues v ON v.id = e.venue_id
       WHERE e.slug = $1`,
      [params.slug]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    return NextResponse.json({ source: "postgres", event: rows[0] });
  }

  const event = getEvent(params.slug);
  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }
  return NextResponse.json({ source: "dummy-data", event });
}
