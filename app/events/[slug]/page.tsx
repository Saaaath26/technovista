"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CalendarPlus,
  PhoneCall,
  Share2,
  MapPin,
  Users,
  Trophy,
  Clock,
  Gauge,
  ChevronLeft,
  CheckCircle2,
  X,
} from "lucide-react";
import { getEvent, events } from "@/data/events";
import { getLocation } from "@/data/locations";
import { getIcon } from "@/lib/icons";
import { accentText } from "@/lib/theme";
import PrimaryButton from "@/components/PrimaryButton";

export default function EventDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const event = getEvent(params.slug);
  const eventIndex = event ? events.findIndex((e) => e.slug === event.slug) : 0;
  const eventImage = `/images/event_${(eventIndex !== -1 ? (eventIndex % 3) : 0) + 1}.jpg`;
  const [showRegister, setShowRegister] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!event) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-6">
        <h1 className="font-display text-3xl font-bold">Placard not found</h1>
        <p className="text-mist">This event doesn&rsquo;t exist yet — maybe it hasn&rsquo;t been pinned up.</p>
        <PrimaryButton href="/campus">Back to Central Plaza</PrimaryButton>
      </main>
    );
  }

  const venue = getLocation(event.venueId);
  const Icon = getIcon(event.placard.icon);
  const seatsLeft = event.capacity - event.registered;
  const fillRatio = event.registered / event.capacity;

  const handleAddToCalendar = () => {
    const start = new Date(`${event.date}T09:00:00`);
    const end = new Date(start.getTime() + event.durationHours * 60 * 60 * 1000);
    const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      event.name
    )}&dates=${fmt(start)}/${fmt(end)}&location=${encodeURIComponent(venue.name)}&details=${encodeURIComponent(
      event.description
    )}`;
    window.open(url, "_blank");
  };

  const handleShare = async () => {
    const shareData = {
      title: `${event.name} · TECHNOVISTA`,
      text: `${event.tagline} — at ${venue.name}, TECHNOVISTA fest.`,
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        /* user cancelled */
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareData.url);
    }
  };

  const handleRegisterSubmit = async (formData: FormData) => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug: event.slug,
          name: formData.get("name"),
          email: formData.get("email"),
          teamName: formData.get("teamName"),
        }),
      });
      if (!res.ok) throw new Error("Registration failed");
      setSubmitted(true);
    } catch (e) {
      setError("Something went wrong saving your registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-transparent">
      {/* Immersive fixed full-page backdrop */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center opacity-85"
        style={{ backgroundImage: `url(${eventImage})` }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Venue hero */}
        <section className="relative h-[68vh] min-h-[480px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/10" aria-hidden="true" />

        <button
          onClick={() => router.push("/campus")}
          className="absolute top-6 left-6 z-10 glass rounded-full px-4 py-2 flex items-center gap-1.5 text-sm text-fog hover:text-amber transition-colors focus-visible:outline-2 focus-visible:outline-amber"
        >
          <ChevronLeft size={16} aria-hidden="true" /> Central Plaza
        </button>

        <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 pb-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-amber font-mono uppercase tracking-widest mb-3"
          >
            <MapPin size={14} aria-hidden="true" />
            Live at {venue.name}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl font-bold leading-[0.95] mb-3"
          >
            {event.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="text-mist text-lg max-w-xl"
          >
            {event.tagline}
          </motion.p>
        </div>
      </section>

      {/* Glassmorphism quick-facts strip */}
      <section className="relative z-10 -mt-10 px-6">
        <div className="mx-auto max-w-5xl glass rounded-2xl grid grid-cols-2 sm:grid-cols-4 divide-x divide-fog/10">
          {[
            { label: "Date", value: new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }), icon: Clock },
            { label: "Team Size", value: event.teamSize, icon: Users },
            { label: "Prize Pool", value: event.prizePool, icon: Trophy },
            { label: "Difficulty", value: event.difficulty, icon: Gauge },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1.5 px-3 py-5 text-center">
              <stat.icon size={16} className={accentText[event.placard.accent]} aria-hidden="true" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-mist">{stat.label}</span>
              <span className="font-display font-semibold text-fog text-sm">{stat.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Main content */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-14 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h2 className="font-display text-2xl font-bold mb-3">About the event</h2>
            <p className="text-mist leading-relaxed">{event.longDescription}</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold mb-3">Rules &amp; format</h2>
            <ul className="space-y-2.5">
              {event.rules.map((rule, i) => (
                <li key={i} className="flex gap-3 text-mist text-sm leading-relaxed">
                  <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${accentText[event.placard.accent]}`} aria-hidden="true" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold mb-3">Where you&rsquo;ll be</h2>
            <div className="glass rounded-2xl overflow-hidden">
              <div
                className="h-44 bg-cover bg-center"
                style={{ backgroundImage: `url(${venue.image})` }}
                role="img"
                aria-label={`Photograph of ${venue.name}`}
              />
              <div className="p-5">
                <p className="font-display font-semibold text-fog mb-1">{venue.name}</p>
                <p className="text-sm text-mist leading-relaxed">{venue.description}</p>
                <a
                  href="/map"
                  className="inline-flex items-center gap-1.5 mt-3 text-xs font-mono uppercase tracking-wider text-amber hover:underline"
                >
                  <MapPin size={12} aria-hidden="true" /> View on campus map
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky action sidebar */}
        <aside className="lg:col-span-1">
          <div className="glass rounded-2xl p-6 sticky top-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full ${accentText[event.placard.accent]} bg-fog/5`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-mist">{event.category}</p>
                <p className="font-display font-semibold text-fog">{event.name}</p>
              </div>
            </div>

            <div className="text-sm text-mist space-y-2 border-t border-fog/10 pt-4">
              <p>
                <span className="text-fog">Time:</span> {event.time}
              </p>
              <p>
                <span className="text-fog">Register by:</span>{" "}
                {new Date(event.registrationDeadline).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}
              </p>
              <p>
                <span className="text-fog">Seats:</span> {seatsLeft > 0 ? `${seatsLeft} left of ${event.capacity}` : "Full"}
              </p>
              <div className="h-1.5 rounded-full bg-fog/10 overflow-hidden">
                <div
                  className={`h-full rounded-full ${fillRatio > 0.85 ? "bg-magenta" : "bg-teal"}`}
                  style={{ width: `${Math.min(fillRatio * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <PrimaryButton
                variant={event.placard.accent}
                className="w-full"
                onClick={() => setShowRegister(true)}
              >
                {seatsLeft > 0 ? "Register Now" : "Join Waitlist"}
              </PrimaryButton>
              <PrimaryButton variant="ghost" className="w-full" onClick={handleAddToCalendar} icon={<CalendarPlus size={16} aria-hidden="true" />}>
                Add to Calendar
              </PrimaryButton>
              <PrimaryButton variant="ghost" className="w-full" onClick={handleShare} icon={<Share2 size={16} aria-hidden="true" />}>
                Share Event
              </PrimaryButton>
            </div>

            <div className="border-t border-fog/10 pt-4">
              <p className="text-[11px] font-mono uppercase tracking-widest text-mist mb-2">Coordinators</p>
              {event.coordinators.map((c) => (
                <div key={c.email} className="text-sm mb-2">
                  <p className="text-fog font-medium">{c.name} <span className="text-mist font-normal">· {c.role}</span></p>
                  <a href={`tel:${c.phone}`} className="text-amber text-xs inline-flex items-center gap-1 hover:underline">
                    <PhoneCall size={11} aria-hidden="true" /> {c.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Registration modal */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 px-6" role="dialog" aria-modal="true" aria-label={`Register for ${event.name}`}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-7 w-full max-w-md relative"
          >
            <button
              onClick={() => {
                setShowRegister(false);
                setSubmitted(false);
              }}
              className="absolute top-4 right-4 text-mist hover:text-fog focus-visible:outline-2 focus-visible:outline-amber rounded-full"
              aria-label="Close registration form"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 size={36} className="mx-auto text-teal mb-3" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold mb-2">You&rsquo;re in!</h3>
                <p className="text-mist text-sm">
                  We&rsquo;ve saved your spot for {event.name}. Coordinator details have been
                  sent to your email.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRegisterSubmit(new FormData(e.currentTarget));
                }}
                className="space-y-4"
              >
                <h3 className="font-display text-xl font-bold">Register for {event.name}</h3>
                <p className="text-xs text-mist">{venue.name} · {event.time}</p>

                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-mist mb-1.5">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg bg-deep border border-fog/15 px-3 py-2.5 text-sm text-fog focus-visible:outline-2 focus-visible:outline-amber"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-mist mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg bg-deep border border-fog/15 px-3 py-2.5 text-sm text-fog focus-visible:outline-2 focus-visible:outline-amber"
                  />
                </div>
                {event.teamSize !== "Individual" && (
                  <div>
                    <label htmlFor="teamName" className="block text-xs font-mono uppercase tracking-wider text-mist mb-1.5">
                      Team name
                    </label>
                    <input
                      id="teamName"
                      name="teamName"
                      className="w-full rounded-lg bg-deep border border-fog/15 px-3 py-2.5 text-sm text-fog focus-visible:outline-2 focus-visible:outline-amber"
                    />
                  </div>
                )}

                {error && <p className="text-magenta text-xs">{error}</p>}

                <PrimaryButton type="submit" variant={event.placard.accent} className="w-full">
                  {submitting ? "Saving..." : "Confirm Registration"}
                </PrimaryButton>
              </form>
            )}
          </motion.div>
        </div>
      )}
      </div>
    </main>
  );
}
