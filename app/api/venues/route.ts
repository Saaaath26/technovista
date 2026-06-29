import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { locations } from "@/data/locations";

export async function GET() {
  const pool = getPool();

  if (pool) {
    const { rows } = await pool.query(`SELECT * FROM venues ORDER BY minutes_from_gate ASC`);
    return NextResponse.json({ source: "postgres", venues: rows });
  }

  return NextResponse.json({ source: "dummy-data", venues: locations });
}
