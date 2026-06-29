export type Accent = "amber" | "magenta" | "teal";

export const accentText: Record<Accent, string> = {
  amber: "text-amber",
  magenta: "text-magenta",
  teal: "text-teal",
};

export const accentBorder: Record<Accent, string> = {
  amber: "border-amber/40",
  magenta: "border-magenta/40",
  teal: "border-teal/40",
};

export const accentGlow: Record<Accent, string> = {
  amber: "shadow-[0_0_45px_rgba(255,179,71,0.35)]",
  magenta: "shadow-[0_0_45px_rgba(255,77,141,0.35)]",
  teal: "shadow-[0_0_45px_rgba(45,212,191,0.35)]",
};

export const accentBg: Record<Accent, string> = {
  amber: "bg-amber/15",
  magenta: "bg-magenta/15",
  teal: "bg-teal/15",
};

export const accentRing: Record<Accent, string> = {
  amber: "ring-amber/50",
  magenta: "ring-magenta/50",
  teal: "ring-teal/50",
};
