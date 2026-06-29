"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { locations, type LocationId } from "@/data/locations";
import { getEventsByVenue } from "@/data/events";

interface CampusMapProps {
  className?: string;
  activeId?: LocationId | null;
}

export default function CampusMap({ className = "", activeId = null }: CampusMapProps) {
  const router = useRouter();
  const [hovered, setHovered] = useState<LocationId | null>(null);

  const drawnPaths = new Set<string>();
  const paths: { from: LocationId; to: LocationId }[] = [];
  locations.forEach((loc) => {
    loc.nearby.forEach((n) => {
      const key = [loc.id, n].sort().join("__");
      if (!drawnPaths.has(key)) {
        drawnPaths.add(key);
        paths.push({ from: loc.id, to: n });
      }
    });
  });

  const get = (id: LocationId) => locations.find((l) => l.id === id)!;

  return (
    <div className={`relative w-full ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        role="img"
        aria-label="Interactive map of the TECHNOVISTA campus showing landmark locations and walking paths"
      >
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#171C36" />
            <stop offset="100%" stopColor="#0B0E1A" />
          </radialGradient>
          <radialGradient id="mapVignette" cx="50%" cy="50%" r="70%">
            <stop offset="40%" stopColor="transparent" stopOpacity="0" />
            <stop offset="100%" stopColor="#0B0E1A" stopOpacity="0.9" />
          </radialGradient>
        </defs>
        
        {/* Physical Campus Map Background */}
        <image
          href="/images/vnr_map.jpg"
          x="0"
          y="0"
          width="100"
          height="100"
          preserveAspectRatio="xMidYMid slice"
          className="opacity-70 saturate-[1.1]"
        />
        
        {/* Hologram vignette to blend edges */}
        <rect x="0" y="0" width="100" height="100" fill="url(#mapVignette)" className="pointer-events-none" />

        {paths.map((p, i) => {
          const a = get(p.from).map;
          const b = get(p.to).map;
          const isHighlighted = hovered === p.from || hovered === p.to;
          return (
            <motion.line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={isHighlighted ? "#2DD4BF" : "#9BA3C7"}
              strokeOpacity={isHighlighted ? 0.65 : 0.18}
              strokeWidth={isHighlighted ? 0.6 : 0.4}
              strokeDasharray="1.2 1.4"
              animate={isHighlighted ? { strokeDashoffset: [-10, 0] } : {}}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          );
        })}

        {locations.map((loc) => {
          const count = getEventsByVenue(loc.id).length;
          const isActive = activeId === loc.id;
          const isHovered = hovered === loc.id;
          const radius = loc.id === "main-entrance" || loc.id === "central-plaza" ? 3.4 : 2.4 + Math.min(count, 4) * 0.25;
          return (
            <g key={loc.id}>
              {/* Radar pulse wave */}
              <motion.circle
                cx={loc.map.x}
                cy={loc.map.y}
                r={radius + 3.5}
                stroke={isActive || isHovered ? "#FFB347" : "#2DD4BF"}
                strokeWidth={0.2}
                fill="none"
                initial={{ scale: 0.6, opacity: 0.8 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{
                  repeat: Infinity,
                  duration: 2.4,
                  ease: "easeOut",
                  delay: Math.random() * 2,
                }}
              />
              
              <motion.circle
                cx={loc.map.x}
                cy={loc.map.y}
                r={radius}
                fill={isActive || isHovered ? "#FFB347" : "#FF4D8D"}
                fillOpacity={isActive || isHovered ? 1.0 : 0.7}
                stroke="#0B0E1A"
                strokeWidth={0.4}
                style={{ cursor: "pointer" }}
                whileHover={{ scale: 1.3 }}
                onMouseEnter={() => setHovered(loc.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => router.push(`/campus?venue=${loc.id}`)}
                tabIndex={0}
                role="button"
                aria-label={`${loc.name}: ${count} event${count === 1 ? "" : "s"}. Open in Central Plaza.`}
              />
              <text
                x={loc.map.x}
                y={loc.map.y + radius + 3.4}
                textAnchor="middle"
                fontSize="2.4"
                fill="#E7E9F5"
                opacity={isActive || isHovered ? 1 : 0.6}
                style={{ pointerEvents: "none", fontFamily: "var(--font-body)", fontWeight: 600 }}
              >
                {loc.shortName}
              </text>
            </g>
          );
        })}
      </svg>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute left-1/2 bottom-2 -translate-x-1/2 glass rounded-xl px-4 py-3 text-sm max-w-xs"
          >
            <p className="font-display font-semibold text-fog">{get(hovered).name}</p>
            <p className="text-mist text-xs mt-1">{get(hovered).tagline}</p>
            <p className="text-amber text-xs mt-2 font-mono">
              {getEventsByVenue(hovered).length} event{getEventsByVenue(hovered).length === 1 ? "" : "s"} here · click to view
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
