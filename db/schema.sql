-- TECHNOVISTA database schema
-- Run with: psql $DATABASE_URL -f db/schema.sql

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS venues (
  id              TEXT PRIMARY KEY,           -- slug, e.g. 'jsk-gardens'
  name            TEXT NOT NULL,
  short_name      TEXT NOT NULL,
  tagline         TEXT NOT NULL,
  description     TEXT NOT NULL,
  image_url       TEXT NOT NULL,
  map_x           NUMERIC(5,2) NOT NULL,        -- percent position on stylized map
  map_y           NUMERIC(5,2) NOT NULL,
  minutes_from_gate INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS venue_links (
  venue_id        TEXT NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
  nearby_venue_id TEXT NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
  PRIMARY KEY (venue_id, nearby_venue_id)
);

CREATE TABLE IF NOT EXISTS events (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                  TEXT UNIQUE NOT NULL,
  name                  TEXT NOT NULL,
  category              TEXT NOT NULL,
  tagline               TEXT NOT NULL,
  description           TEXT NOT NULL,
  long_description       TEXT NOT NULL,
  venue_id              TEXT NOT NULL REFERENCES venues(id),
  event_date            DATE NOT NULL,
  event_time_label      TEXT NOT NULL,
  duration_hours        NUMERIC(4,1) NOT NULL,
  rules                 TEXT[] NOT NULL DEFAULT '{}',
  difficulty            TEXT NOT NULL,
  team_size_label       TEXT NOT NULL,
  prize_pool_label       TEXT NOT NULL,
  registration_deadline  DATE NOT NULL,
  placard_icon          TEXT NOT NULL,
  placard_accent        TEXT NOT NULL,
  placard_variant       TEXT NOT NULL,
  placard_rotation      NUMERIC(4,1) NOT NULL DEFAULT 0,
  capacity              INTEGER NOT NULL,
  tags                  TEXT[] NOT NULL DEFAULT '{}',
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_events_venue ON events(venue_id);
CREATE INDEX IF NOT EXISTS idx_events_category ON events(category);

CREATE TABLE IF NOT EXISTS event_coordinators (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id    UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS registrations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id      UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  full_name     TEXT NOT NULL,
  email         TEXT NOT NULL,
  team_name     TEXT,
  status        TEXT NOT NULL DEFAULT 'confirmed', -- confirmed | waitlisted | cancelled
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (event_id, email)
);

CREATE INDEX IF NOT EXISTS idx_registrations_event ON registrations(event_id);

-- Convenience view: live seats-remaining per event
CREATE OR REPLACE VIEW event_availability AS
SELECT
  e.id,
  e.slug,
  e.capacity,
  COUNT(r.id) FILTER (WHERE r.status = 'confirmed') AS registered,
  e.capacity - COUNT(r.id) FILTER (WHERE r.status = 'confirmed') AS seats_left
FROM events e
LEFT JOIN registrations r ON r.event_id = e.id
GROUP BY e.id, e.slug, e.capacity;
