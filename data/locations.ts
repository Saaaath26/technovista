export type LocationId =
  | "main-entrance"
  | "central-plaza"
  | "jsk-gardens"
  | "innovation-hub"
  | "robotics-lab"
  | "library-block"
  | "student-activity-center"
  | "startup-incubation-center"
  | "open-air-auditorium"
  | "ai-research-center"
  | "sports-arena"
  | "administration-block";

export interface CampusLocation {
  id: LocationId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  /** Position on the stylized campus map, in percent (0-100) */
  map: { x: number; y: number };
  /** Approx walking minutes from Main Entrance, used for map storytelling */
  minutesFromGate: number;
  nearby: LocationId[];
  ambientTags: string[];
}

export const locations: CampusLocation[] = [
  {
    id: "main-entrance",
    name: "Main Entrance",
    shortName: "The Gate",
    tagline: "Where the fest begins",
    description:
      "A grand stone-and-glass archway strung with festival lights, the Main Entrance is the first handshake between TECHNOVISTA and everyone who walks through it.",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
    map: { x: 50, y: 92 },
    minutesFromGate: 0,
    nearby: ["central-plaza", "administration-block"],
    ambientTags: ["welcome arch", "string lights", "drumline"],
  },
  {
    id: "central-plaza",
    name: "Central Plaza",
    shortName: "The Plaza",
    tagline: "The heart of campus, the heart of the fest",
    description:
      "Anchored by the campus's iconic illuminated lettering installation, Central Plaza is where every path on campus meets — and where every TECHNOVISTA event is first discovered.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
    map: { x: 50, y: 70 },
    minutesFromGate: 2,
    nearby: [
      "main-entrance",
      "jsk-gardens",
      "innovation-hub",
      "library-block",
      "student-activity-center",
    ],
    ambientTags: ["fairy lights", "street food carts", "live announcements"],
  },
  {
    id: "jsk-gardens",
    name: "JSK Gardens",
    shortName: "JSK Gardens",
    tagline: "Open lawns under string-light canopies",
    description:
      "Named after the campus's founding patron, JSK Gardens is a sprawling lawn framed by banyan trees and fairy-lit canopies — the favourite spot for outdoor showdowns and late-evening crowds.",
    image:
      "https://images.unsplash.com/photo-1530092285049-1c42085fd395?auto=format&fit=crop&w=1600&q=80",
    map: { x: 28, y: 55 },
    minutesFromGate: 4,
    nearby: ["central-plaza", "sports-arena", "open-air-auditorium"],
    ambientTags: ["banyan trees", "lawn seating", "string-light canopy"],
  },
  {
    id: "innovation-hub",
    name: "Innovation Hub",
    shortName: "Innovation Hub",
    tagline: "Glass walls, glowing whiteboards, big ideas",
    description:
      "A glass-walled, multi-level building humming with hackathons and demo nights. Floor-to-ceiling whiteboards and exposed circuitry art set the tone the moment you walk in.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    map: { x: 72, y: 55 },
    minutesFromGate: 5,
    nearby: ["central-plaza", "robotics-lab", "startup-incubation-center", "ai-research-center"],
    ambientTags: ["glass atrium", "LED grid ceiling", "espresso bar"],
  },
  {
    id: "robotics-lab",
    name: "Robotics Lab",
    shortName: "Robotics Lab",
    tagline: "Sparks, servos, and steel arenas",
    description:
      "Part workshop, part battle arena. The Robotics Lab smells faintly of solder and victory, with a reinforced combat ring at its centre for the fest's most chaotic showdowns.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    map: { x: 85, y: 40 },
    minutesFromGate: 7,
    nearby: ["innovation-hub", "ai-research-center"],
    ambientTags: ["combat arena", "workbenches", "spotlights"],
  },
  {
    id: "library-block",
    name: "Library Block",
    shortName: "Library Block",
    tagline: "Quiet halls, quietly intense competitions",
    description:
      "A heritage red-brick block with reading halls that convert into hushed, high-stakes competition rooms during the fest — perfect for the events that reward a sharp, calm mind.",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80",
    map: { x: 22, y: 75 },
    minutesFromGate: 3,
    nearby: ["central-plaza", "administration-block"],
    ambientTags: ["reading halls", "brass lamps", "hushed energy"],
  },
  {
    id: "student-activity-center",
    name: "Student Activity Center",
    shortName: "SAC",
    tagline: "Stages, screens, and a thousand voices",
    description:
      "The SAC's multipurpose hall is part stage, part LAN cafe, part exhibition floor — reconfigured every few hours throughout the fest to host whatever's happening next.",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=80",
    map: { x: 65, y: 78 },
    minutesFromGate: 4,
    nearby: ["central-plaza", "open-air-auditorium", "sports-arena"],
    ambientTags: ["LAN setup", "stage lighting", "crowd chants"],
  },
  {
    id: "startup-incubation-center",
    name: "Startup Incubation Center",
    shortName: "SIC",
    tagline: "Where pitches become possibilities",
    description:
      "A polished, boardroom-lined building where the campus's own startups are born. During TECHNOVISTA, its central pitch hall hosts the fest's most ambitious founders-in-the-making.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80",
    map: { x: 80, y: 68 },
    minutesFromGate: 6,
    nearby: ["innovation-hub", "ai-research-center"],
    ambientTags: ["pitch stage", "boardroom glass", "investor row"],
  },
  {
    id: "open-air-auditorium",
    name: "Open Air Auditorium",
    shortName: "Open Air Auditorium",
    tagline: "Amphitheatre seating under the night sky",
    description:
      "A tiered stone amphitheatre that fills with a thousand voices after sundown — the natural home for TECHNOVISTA's debates, talks, and big closing-night moments.",
    image:
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1600&q=80",
    map: { x: 40, y: 38 },
    minutesFromGate: 8,
    nearby: ["jsk-gardens", "student-activity-center"],
    ambientTags: ["amphitheatre", "stage lights", "open sky"],
  },
  {
    id: "ai-research-center",
    name: "AI Research Center",
    shortName: "AI Research Center",
    tagline: "Server hum, screen glow, sharp focus",
    description:
      "A low-lit, climate-controlled research block where racks of servers hum behind glass. By day it trains models; during the fest, it trains champions of data and algorithms.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    map: { x: 90, y: 50 },
    minutesFromGate: 7,
    nearby: ["robotics-lab", "innovation-hub", "startup-incubation-center"],
    ambientTags: ["server glow", "dual monitors", "low hum"],
  },
  {
    id: "sports-arena",
    name: "Sports Arena",
    shortName: "Sports Arena",
    tagline: "Floodlights, scoreboards, roaring stands",
    description:
      "The campus's multi-court arena, usually home to basketball and athletics, rigged for the fest with big screens and stadium seating for its esports finals.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    map: { x: 35, y: 18 },
    minutesFromGate: 10,
    nearby: ["jsk-gardens", "student-activity-center"],
    ambientTags: ["floodlights", "big screen", "stadium seating"],
  },
  {
    id: "administration-block",
    name: "Administration Block",
    shortName: "Admin Block",
    tagline: "The fest's command centre",
    description:
      "A colonnaded heritage building that quietly runs the whole show — registration helpdesks, organising committee offices, and the lost-and-found all live here.",
    image:
      "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1600&q=80",
    map: { x: 20, y: 90 },
    minutesFromGate: 1,
    nearby: ["main-entrance", "library-block"],
    ambientTags: ["help desk", "colonnade", "noticeboards"],
  },
];

export const getLocation = (id: LocationId) =>
  locations.find((l) => l.id === id)!;
