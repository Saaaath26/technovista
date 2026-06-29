"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import CampusMap from "@/components/CampusMap";
import { locations } from "@/data/locations";
import { getEventsByVenue } from "@/data/events";

export default function CampusMapPage() {
  return (
    <main className="relative min-h-screen bg-transparent px-6 py-10">
      {/* Immersive fixed full-page backdrop */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: "url(/images/vnr_map.jpg)" }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-5xl">
        <Link
          href="/campus"
          className="inline-flex items-center gap-1.5 text-sm text-mist hover:text-amber mb-6 focus-visible:outline-2 focus-visible:outline-amber rounded"
        >
          <ChevronLeft size={16} aria-hidden="true" /> Back to Central Plaza
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl sm:text-4xl font-bold mb-2"
        >
          Walk the <span className="text-gradient">whole campus</span>
        </motion.h1>
        <p className="text-mist mb-8 max-w-xl">
          Every dot is a landmark hosting TECHNOVISTA events. Hover to see
          what&rsquo;s happening there, or tap a dot to jump straight to its
          placards in Central Plaza.
        </p>

        <div className="glass rounded-3xl p-4 sm:p-6 mb-10">
          <CampusMap className="aspect-[10/9]" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((loc) => {
            const count = getEventsByVenue(loc.id).length;
            return (
              <Link
                key={loc.id}
                href={`/campus?venue=${loc.id}`}
                className="glass rounded-xl p-4 hover:border-amber/40 border border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-amber"
              >
                <p className="font-display font-semibold text-fog">{loc.name}</p>
                <p className="text-xs text-mist mt-1">{loc.tagline}</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-teal mt-2">
                  {count} event{count === 1 ? "" : "s"} · {loc.minutesFromGate} min from gate
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
