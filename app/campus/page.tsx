"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Compass } from "lucide-react";
import ParticleField from "@/components/ParticleField";
import EventPlacard from "@/components/EventPlacard";
import PrimaryButton from "@/components/PrimaryButton";
import { events, type EventCategory } from "@/data/events";
import { locations, getLocation } from "@/data/locations";

const categories: ("All" | EventCategory)[] = [
  "All",
  "Coding",
  "AI/ML",
  "Robotics",
  "Entrepreneurship",
  "Gaming",
  "Design",
  "Strategy",
  "Culture",
  "Innovation",
  "Adventure",
];

export default function CentralPlazaPage() {
  return (
    <Suspense fallback={null}>
      <CentralPlaza />
    </Suspense>
  );
}

function CentralPlaza() {
  const searchParams = useSearchParams();
  const venueFilter = searchParams.get("venue");
  const [category, setCategory] = useState<"All" | EventCategory>("All");

  const filtered = useMemo(() => {
    return events.filter((e) => {
      const matchesCategory = category === "All" || e.category === category;
      const matchesVenue = !venueFilter || e.venueId === venueFilter;
      return matchesCategory && matchesVenue;
    });
  }, [category, venueFilter]);

  const focusedVenue = venueFilter ? getLocation(venueFilter as any) : null;

  return (
    <main className="relative min-h-screen bg-transparent">
      {/* Immersive fixed full-page backdrop */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: "url(/images/dashboardoptions.jpg)" }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Plaza hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-void/15 via-void/30 to-void/90" aria-hidden="true" />
        <ParticleField count={20} />

        <div className="relative z-10 px-6 pt-28 pb-16 text-center max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-teal mb-4"
          >
            <MapPin size={12} className="inline mr-2 -mt-0.5" aria-hidden="true" />
            Central Plaza · The Discovery Hub
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold mb-4"
          >
            Every placard tells you{" "}
            <span className="text-gradient">where to go next</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-mist text-base sm:text-lg"
          >
            You&rsquo;re standing under the campus&rsquo;s illuminated lettering
            installation, surrounded by hand-placed boards, hanging banners, and
            glowing displays. Pick one up to see where it leads.
          </motion.p>
        </div>
      </section>

      {/* Focused venue banner, shown when arriving from the map */}
      {focusedVenue && (
        <div className="relative z-10 mx-auto max-w-3xl px-6 -mt-6 mb-6">
          <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between flex-wrap gap-3">
            <p className="text-sm text-mist">
              Showing events at <span className="text-amber font-medium">{focusedVenue.name}</span>
            </p>
            <a href="/campus" className="text-xs font-mono uppercase tracking-wider text-mist hover:text-fog">
              Clear filter ✕
            </a>
          </div>
        </div>
      )}

      {/* Category filter chips */}
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fog
                ${
                  category === c
                    ? "bg-amber text-void"
                    : "glass text-mist hover:text-fog"
                }`}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Placard grid */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        {filtered.length === 0 ? (
          <p className="text-center text-mist py-20">
            No events posted here yet — try another landmark or category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event, i) => (
              <EventPlacard key={event.slug} event={event} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Map callout */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-28 text-center">
        <div className="glass rounded-3xl p-10">
          <Compass className="mx-auto mb-4 text-teal" size={28} aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
            Not sure where a landmark is?
          </h2>
          <p className="text-mist mb-6">
            Walk the full interactive campus map and see exactly how every
            venue connects, before you commit to a path.
          </p>
          <PrimaryButton href="/map" variant="teal">
            Open Campus Map
          </PrimaryButton>
        </div>
      </section>
      </div>
    </main>
  );
}
