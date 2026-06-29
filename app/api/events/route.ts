import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { events } from "@/data/events";

export async function GET(req: NextRequest) {
  const venue = req.nextUrl.searchParams.get("venue");
  const category = req.nextUrl.searchParams.get("category");

  const pool = getPool();

  if (pool) {
    const conditions: string[] = [];
    const values: string[] = [];
    if (venue) {
      values.push(venue);
      conditions.push(`venue_id = $${values.length}`);
    }
    if (category) {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const { rows } = await pool.query(
      `SELECT * FROM events ${where} ORDER BY event_date ASC`,
      values
    );
    return NextResponse.json({ source: "postgres", events: rows });
  }

  // Fallback to in-memory dummy data when no database is configured.
  let result = events;
  if (venue) result = result.filter((e) => e.venueId === venue);
  if (category) result = result.filter((e) => e.category === category);
  return NextResponse.json({ source: "dummy-data", events: result });
}
