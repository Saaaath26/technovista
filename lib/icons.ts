import {
  Terminal,
  BrainCircuit,
  Hammer,
  Bot,
  Rocket,
  MapPinned,
  Lightbulb,
  PenTool,
  Gamepad2,
  Swords,
  ChartSpline,
  Crown,
  Mic2,
  Sparkles,
  Globe,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Terminal,
  BrainCircuit,
  Hammer,
  Bot,
  Rocket,
  MapPinned,
  Lightbulb,
  PenTool,
  Gamepad2,
  Swords,
  ChartSpline,
  Crown,
  Mic2,
  Sparkles,
  Globe,
};

export const getIcon = (name: string): LucideIcon => iconMap[name] ?? Sparkles;
