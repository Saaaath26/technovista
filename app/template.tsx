"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState("idle");

  useEffect(() => {
    setTransitionStage("animating");
    
    // Switch the content to the new page once the portal effect has reached maximum size
    const timer = setTimeout(() => {
      setDisplayChildren(children);
      setTransitionStage("revealing");
    }, 600);

    // Complete the animation cycle and release state
    const resetTimer = setTimeout(() => {
      setTransitionStage("idle");
    }, 1200);

    return () => {
      clearTimeout(timer);
      clearTimeout(resetTimer);
    };
  }, [pathname]);

  // Sync children when idle
  useEffect(() => {
    if (transitionStage === "idle") {
      setDisplayChildren(children);
    }
  }, [children, transitionStage]);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* 3D Content Container with Dynamic Warp Zoom Transitions */}
      <motion.div
        key={`content-${pathname}`}
        initial={{ opacity: 0, scale: 0.9, y: 0, filter: "blur(10px)" }}
        animate={
          transitionStage === "animating"
            ? { opacity: 0, scale: 1.15, y: -20, filter: "blur(12px)" }
            : transitionStage === "revealing"
            ? { opacity: 1, scale: 1.02, y: 0, filter: "blur(2px)" }
            : { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
        }
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full min-h-screen relative z-10"
      >
        {displayChildren}
      </motion.div>

      {/* Futuristic Portal HUD Overlay on Page Transition */}
      <AnimatePresence>
        {(transitionStage === "animating" || transitionStage === "revealing") && (
          <div className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center bg-void/10 backdrop-blur-xs">
            {/* Center rotating radar ring */}
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{ scale: [0, 1.4, 2.8], opacity: [0, 0.85, 0], rotate: 180 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="absolute w-80 h-80 rounded-full border-2 border-dashed border-teal/40 flex items-center justify-center"
            >
              {/* Inner dual ring */}
              <div className="w-60 h-60 rounded-full border border-double border-magenta/40" />
            </motion.div>

            {/* Glowing expansion wave 1 - Amber */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: [0.1, 2.2], opacity: [0, 0.75, 0] }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute w-96 h-96 rounded-full border-4 border-amber shadow-[0_0_80px_rgba(255,179,71,0.55)]"
            />

            {/* Glowing expansion wave 2 - Magenta */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: [0.1, 2.6], opacity: [0, 0.65, 0] }}
              transition={{ duration: 1.0, delay: 0.08, ease: "easeOut" }}
              className="absolute w-96 h-96 rounded-full border-2 border-magenta shadow-[0_0_60px_rgba(255,77,141,0.45)]"
            />

            {/* Glowing expansion wave 3 - Teal */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: [0.1, 3.0], opacity: [0, 0.55, 0] }}
              transition={{ duration: 1.1, delay: 0.16, ease: "easeOut" }}
              className="absolute w-96 h-96 rounded-full border-2 border-teal shadow-[0_0_60px_rgba(45,212,191,0.35)]"
            />

            {/* Glitch loading scanner sweeps */}
            <motion.div
              initial={{ width: "0%", opacity: 0 }}
              animate={{ width: ["0%", "100%", "0%"], opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className="absolute h-[2px] bg-gradient-to-r from-transparent via-teal to-transparent shadow-[0_0_20px_#2DD4BF]"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
