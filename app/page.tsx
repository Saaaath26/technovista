"use client";

import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, DoorOpen } from "lucide-react";
import ParticleField from "@/components/ParticleField";
import PrimaryButton from "@/components/PrimaryButton";

export default function MainEntrance() {
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const enterCampus = () => router.push("/campus");

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent">
      {/* Backdrop image: campus gate at dusk */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/images/intiial_landing_page.jpg)",
          }}
        />
        <div className="absolute inset-0 bg-void/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/40 to-void/90" />
      </motion.div>

      <ParticleField count={36} />

      <motion.section
        style={{ opacity: fadeOut }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.35em] text-amber mb-6"
        >
          14 – 16 March · Riverdale Institute of Technology
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.95]"
        >
          <span className="text-gradient">TECHNOVISTA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-6 max-w-xl text-lg text-mist"
        >
          The gates are open. Step inside, walk the campus, and discover where
          three days of code, robots, pitches, and play come alive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <PrimaryButton
            onClick={enterCampus}
            size="lg"
            variant="amber"
            icon={<DoorOpen size={20} aria-hidden="true" />}
          >
            Enter Technovista
          </PrimaryButton>
          <PrimaryButton href="/map" size="lg" variant="ghost">
            Preview the Campus Map
          </PrimaryButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 flex flex-col items-center gap-2 text-mist"
        >
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown size={16} aria-hidden="true" />
          </motion.span>
        </motion.div>
      </motion.section>

      {/* Gate detail strip — the "opening gates" storytelling beat on scroll */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl p-10 sm:p-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            This isn&rsquo;t a brochure. It&rsquo;s a campus.
          </h2>
          <p className="text-mist text-base sm:text-lg leading-relaxed mb-8">
            Twelve landmarks. Fifteen events. One sprawling fest spread across
            real corners of campus — from the lawns of JSK Gardens to the
            server-hum of the AI Research Center. Walk through, find the
            placards, and land exactly where the action happens.
          </p>
          <PrimaryButton onClick={enterCampus} variant="amber" icon={<DoorOpen size={18} aria-hidden="true" />}>
            Walk Through the Gates
          </PrimaryButton>
        </motion.div>
      </section>
    </main>
  );
}
