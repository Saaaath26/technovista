import { Pool } from "pg";

/**
 * Lazily-created singleton Postgres pool.
 * Returns null when DATABASE_URL isn't configured so API routes can
 * gracefully fall back to in-memory dummy data during local/demo use.
 */
let pool: Pool | null = null;

export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes("localhost")
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return pool;
}
