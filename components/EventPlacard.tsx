"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { events, type FestEvent } from "@/data/events";
import { getLocation } from "@/data/locations";
import { getIcon } from "@/lib/icons";
import { accentBg, accentBorder, accentGlow, accentText } from "@/lib/theme";

interface EventPlacardProps {
  event: FestEvent;
  index: number;
}

const variantFrame: Record<string, string> = {
  poster: "rounded-2xl",
  banner: "rounded-md",
  notice: "rounded-sm",
  digital: "rounded-xl",
  signboard: "rounded-lg",
  board: "rounded-lg",
};

const variantLabel: Record<string, string> = {
  poster: "Event Poster",
  banner: "Hanging Banner",
  notice: "Campus Notice",
  digital: "Digital Display",
  signboard: "Festival Signboard",
  board: "Student Placard",
};

export default function EventPlacard({ event, index }: EventPlacardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const venue = getLocation(event.venueId);
  const Icon = getIcon(event.placard.icon);

  const eventIndex = events.findIndex((e) => e.slug === event.slug);
  const eventImage = `/images/event_${(eventIndex !== -1 ? (eventIndex % 3) : 0) + 1}.jpg`;

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 220, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: event.placard.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: event.placard.rotation }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.07 }}
      style={{ perspective: 900 }}
      className="group relative"
    >
      <Link
        href={`/events/${event.slug}`}
        aria-label={`Open event details for ${event.name} at ${venue.name}`}
        className="block focus-visible:outline-none"
      >
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{ rotateX, rotateY }}
          whileHover={{ scale: 1.04, rotate: 0 }}
          whileFocus={{ scale: 1.04, rotate: 0 }}
          tabIndex={0}
          className={`relative glass ${variantFrame[event.placard.variant]} p-5 w-full
            border ${accentBorder[event.placard.accent]} overflow-hidden
            transition-shadow duration-300 group-hover:${accentGlow[event.placard.accent]}
            focus-visible:ring-2 ${accentGlow[event.placard.accent]}`}
        >
          {/* Glass hover-reveal background image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-15 transition-opacity duration-500 scale-[1.08] group-hover:scale-100 transition-transform duration-700 pointer-events-none"
            style={{ backgroundImage: `url(${eventImage})` }}
          />

          {/* String / pin / tape detail per placard personality */}
          {event.placard.variant === "notice" && (
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-10 bg-fog/20 rotate-2 rounded-sm" />
          )}
          {event.placard.variant === "banner" && (
            <>
              <span className="absolute -top-3 left-6 h-6 w-px bg-fog/30" />
              <span className="absolute -top-3 right-6 h-6 w-px bg-fog/30" />
            </>
          )}
          {event.placard.variant === "signboard" && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full border border-fog/30" />
          )}

          <div className="flex items-center justify-between mb-4">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full ${accentBg[event.placard.accent]} ${accentText[event.placard.accent]}`}
            >
              <Icon size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-mist">
              {variantLabel[event.placard.variant]}
            </span>
          </div>

          <p className={`font-mono text-[11px] uppercase tracking-widest mb-1 ${accentText[event.placard.accent]}`}>
            {event.category}
          </p>
          <h3 className="font-display text-xl font-bold text-fog leading-snug mb-1">
            {event.name}
          </h3>
          <p className="text-sm text-mist mb-4 leading-relaxed">{event.tagline}</p>

          <div className="flex items-center justify-between text-xs text-mist font-mono border-t border-fog/10 pt-3">
            <span className="truncate">{venue.shortName}</span>
            <span>{event.prizePool}</span>
          </div>

          {event.registered / event.capacity > 0.85 && (
            <span className="absolute top-3 right-3 rounded-full bg-magenta/20 text-magenta text-[10px] font-mono uppercase tracking-wider px-2 py-1">
              Filling fast
            </span>
          )}
        </motion.div>
      </Link>
    </motion.div>
  );
}
