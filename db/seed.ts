/**
 * Seeds the TECHNOVISTA database with the dummy venues and events
 * defined in /data, so the same data backs both the static site and
 * a real Postgres-backed deployment.
 *
 * Usage: npm run db:seed   (requires DATABASE_URL in the environment)
 */
import { Pool } from "pg";
import { locations } from "../data/locations";
import { events } from "../data/events";

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. Aborting seed.");
    process.exit(1);
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    for (const loc of locations) {
      await client.query(
        `INSERT INTO venues (id, name, short_name, tagline, description, image_url, map_x, map_y, minutes_from_gate)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (id) DO UPDATE SET
           name = EXCLUDED.name,
           short_name = EXCLUDED.short_name,
           tagline = EXCLUDED.tagline,
           description = EXCLUDED.description,
           image_url = EXCLUDED.image_url,
           map_x = EXCLUDED.map_x,
           map_y = EXCLUDED.map_y,
           minutes_from_gate = EXCLUDED.minutes_from_gate`,
        [loc.id, loc.name, loc.shortName, loc.tagline, loc.description, loc.image, loc.map.x, loc.map.y, loc.minutesFromGate]
      );
    }

    for (const loc of locations) {
      for (const nearbyId of loc.nearby) {
        await client.query(
          `INSERT INTO venue_links (venue_id, nearby_venue_id) VALUES ($1, $2)
           ON CONFLICT DO NOTHING`,
          [loc.id, nearbyId]
        );
      }
    }

    for (const ev of events) {
      const res = await client.query(
        `INSERT INTO events (
            slug, name, category, tagline, description, long_description, venue_id,
            event_date, event_time_label, duration_hours, rules, difficulty,
            team_size_label, prize_pool_label, registration_deadline,
            placard_icon, placard_accent, placard_variant, placard_rotation, capacity, tags
         ) VALUES (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21
         )
         ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        [
          ev.slug,
          ev.name,
          ev.category,
          ev.tagline,
          ev.description,
          ev.longDescription,
          ev.venueId,
          ev.date,
          ev.time,
          ev.durationHours,
          ev.rules,
          ev.difficulty,
          ev.teamSize,
          ev.prizePool,
          ev.registrationDeadline,
          ev.placard.icon,
          ev.placard.accent,
          ev.placard.variant,
          ev.placard.rotation,
          ev.capacity,
          ev.tags,
        ]
      );
      const eventId = res.rows[0].id;

      for (const c of ev.coordinators) {
        await client.query(
          `INSERT INTO event_coordinators (event_id, name, role, phone, email) VALUES ($1,$2,$3,$4,$5)`,
          [eventId, c.name, c.role, c.phone, c.email]
        );
      }
    }

    await client.query("COMMIT");
    console.log(`Seeded ${locations.length} venues and ${events.length} events.`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Seed failed:", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
