# TECHNOVISTA — Virtual Campus Fest Experience

A cinematic, location-driven website for a college techno-cultural fest.
Instead of an event-listing portal, the site is structured as a walk through
campus: **Main Entrance → Central Plaza (event discovery hub) → venue-hero
event pages**, with a full interactive campus map tying it all together.

All content (campus locations, events, coordinators, prize pools) is
realistic **dummy data** in `/data`, ready to be swapped for your college's
real information.

---

## 1. Design plan

**Subject:** a night-time campus fest — string lights, glass-walled labs,
an amphitheatre under the sky, a plaza with an illuminated lettering
installation.

**Palette**
| Token | Hex | Use |
|---|---|---|
| `void` | `#0B0E1A` | base background, the night sky |
| `deep` / `dusk` | `#11152B` / `#171C36` | panel backgrounds |
| `fog` | `#E7E9F5` | primary text |
| `mist` | `#9BA3C7` | secondary text |
| `amber` | `#FFB347` | lantern glow / primary actions |
| `magenta` | `#FF4D8D` | neon signage / gaming & combat events |
| `teal` | `#2DD4BF` | tech/AI glow |

**Type:** Space Grotesk (display, festival-signage personality) + Inter
(body, readable at length) + JetBrains Mono (timestamps, categories, stats
— the "campus noticeboard" register).

**Signature element:** the **event placard** — every event is a
hand-placed object (poster, hanging banner, corkboard notice, digital
display, signboard, or clipboard) with its own tilt, pins/tape/strings, and
3D hover response, scattered around the plaza rather than listed in a grid
of identical cards.

---

## 2. User journey

```
/                  Main Entrance — full-screen gate, particles, parallax,
                    "Enter Technovista" CTA
   │
   ▼
/campus            Central Plaza — discovery hub, placards by category,
                    optional ?venue= filter from the map
   │
   ▼
/events/[slug]      Venue-hero event page — venue photo as hero, full
                    details, Register / Add to Calendar / Share / Contact
   │
   ▼
/map                Full interactive campus map — every venue as a node,
                    paths between them, click-through back into /campus
```

Navigation is landmark-driven on purpose: the map and the plaza are the
"menus," not a navbar.

---

## 3. Folder structure

```
technovista/
├─ app/
│  ├─ page.tsx                 Main Entrance
│  ├─ campus/page.tsx           Central Plaza hub
│  ├─ events/[slug]/page.tsx    Venue-hero event detail
│  ├─ map/page.tsx              Interactive campus map
│  ├─ layout.tsx                Fonts, metadata
│  └─ api/
│     ├─ events/route.ts        GET list (filter by venue/category)
│     ├─ events/[slug]/route.ts GET single event
│     ├─ venues/route.ts        GET all locations
│     └─ register/route.ts      POST registration
├─ components/
│  ├─ EventPlacard.tsx           3D-tilt interactive placard
│  ├─ CampusMap.tsx              SVG map with nodes + paths
│  ├─ ParticleField.tsx          Ambient floating light motes
│  └─ PrimaryButton.tsx          Glowing CTA button
├─ data/
│  ├─ locations.ts               12 dummy campus landmarks
│  └─ events.ts                  15 dummy fest events
├─ lib/
│  ├─ db.ts                      Postgres pool (optional)
│  ├─ icons.ts                   Placard icon registry
│  └─ theme.ts                   Accent-color utility classes
├─ db/
│  ├─ schema.sql                 Venues / Events / Registrations schema
│  └─ seed.ts                    Loads /data into Postgres
└─ styles/globals.css
```

---

## 4. Data model

**Venues** (12): Main Entrance, Central Plaza, JSK Gardens, Innovation Hub,
Robotics Lab, Library Block, Student Activity Center, Startup Incubation
Center, Open Air Auditorium, AI Research Center, Sports Arena,
Administration Block. Each has a position on the stylized map, a list of
nearby venues (used to draw walking paths), and an Unsplash placeholder
photo.

**Events** (15): CodeSprint, AI Arena, HackForge, RoboWars, Startup
Summit, Treasure Hunt, Quiz Quest, Designathon, BGMI Championship, Valorant
Clash, Data Science Challenge, Chess Masters, Debate Clash, Innovation
Expo, Webathon — each with category, venue, date/time, rules, difficulty,
team size, prize pool, deadline, coordinators, and a `placard` style object
(icon, accent color, shape variant, tilt) that drives its personality in
the Plaza.

**Postgres schema** (`db/schema.sql`): `venues`, `venue_links`, `events`,
`event_coordinators`, `registrations`, plus an `event_availability` view
for live seats-remaining.

---

## 5. API design

| Route | Method | Purpose |
|---|---|---|
| `/api/venues` | GET | All campus locations |
| `/api/events` | GET | All events, optional `?venue=` / `?category=` |
| `/api/events/[slug]` | GET | Single event detail |
| `/api/register` | POST | `{ eventSlug, name, email, teamName? }` |

All routes check `process.env.DATABASE_URL`: if it's set, they read/write
real Postgres; if it's not, they transparently fall back to the dummy data
in `/data`, so the site is fully functional with zero setup and ready to be
pointed at a real database later.

---

## 6. Animation strategy (Framer Motion)

- **Page-load sequences:** staggered fade/slide-up on the entrance hero and
  plaza hero copy.
- **Scroll-based reveal:** the "gates opening" storytelling panel on `/`
  uses `whileInView`; placards in `/campus` stagger in with
  `viewport={{ once: true }}`.
- **3D tilt:** `EventPlacard` tracks mouse position with `useMotionValue` +
  `useSpring` to rotate on `rotateX`/`rotateY`, reset on mouse leave —
  contained per-card so it doesn't fight the page's own parallax.
- **Ambient motion:** `ParticleField` loops slow vertical drift + opacity
  pulses on randomly seeded light motes (lantern/firefly effect).
- **Cinematic scene change:** the venue hero on the event page treats the
  venue photo as a blurred, dark-overlaid backdrop so the location reads
  instantly before any text is parsed.
- `prefers-reduced-motion` is respected globally via `globals.css`.

---

## 7. Accessibility

- Visible focus rings (`:focus-visible`) tuned for the dark theme.
- All interactive placards and map nodes are reachable by keyboard
  (`tabIndex`, `role="button"`, descriptive `aria-label`s).
- Map SVG carries a descriptive `aria-label`; decorative backgrounds use
  `aria-hidden`.
- Color contrast: body text uses `fog` (#E7E9F5) on `void` (#0B0E1A),
  comfortably above WCAG AA for normal text.
- Registration modal uses `role="dialog"` / `aria-modal`.

---

## 8. Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

No database is required to explore the full experience — every API route
falls back to the dummy data automatically.

### Connecting Postgres (optional)

```bash
createdb technovista
export DATABASE_URL=postgresql://user:password@localhost:5432/technovista
psql $DATABASE_URL -f db/schema.sql
npm run db:seed     # loads /data into the database
```

---

## 9. Deployment (Vercel)

1. Push this project to a GitHub repository.
2. Import it in Vercel.
3. (Optional) Add a `DATABASE_URL` environment variable pointing to a
   managed Postgres instance (Vercel Postgres, Neon, Supabase, RDS, etc.).
   Run `db/schema.sql` against it and `npm run db:seed` once.
4. Deploy — no other configuration is required; the app is a standard
   Next.js 14 App Router project with `next build` / `next start`.

If `DATABASE_URL` is omitted, the deployed site runs entirely on the dummy
data in `/data`, which is ideal for a fast preview or demo deployment.

---

## 10. Replacing the dummy content

Everything content-specific lives in two files:

- `data/locations.ts` — campus landmarks, photos, map positions
- `data/events.ts` — events, rules, coordinators, prize pools, placard
  styling

Swap in your real college's locations and events there (and re-run
`npm run db:seed` if you're using Postgres) — no component code needs to
change.
