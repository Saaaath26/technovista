import type { LocationId } from "./locations";

export type EventCategory =
  | "Coding"
  | "AI/ML"
  | "Robotics"
  | "Entrepreneurship"
  | "Gaming"
  | "Design"
  | "Strategy"
  | "Culture"
  | "Innovation"
  | "Adventure";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced" | "All Levels";

export interface PlacardStyle {
  /** lucide-react icon name */
  icon: string;
  accent: "amber" | "magenta" | "teal";
  /** placard shape personality, purely for art-direction in the UI */
  variant: "poster" | "banner" | "notice" | "digital" | "signboard" | "board";
  rotation: number; // base tilt in degrees, for hand-placed feel
}

export interface CoordinatorInfo {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface FestEvent {
  slug: string;
  name: string;
  category: EventCategory;
  tagline: string;
  description: string;
  longDescription: string;
  venueId: LocationId;
  date: string; // ISO date
  time: string; // display string
  durationHours: number;
  rules: string[];
  difficulty: Difficulty;
  teamSize: string;
  prizePool: string;
  registrationDeadline: string; // ISO date
  coordinators: CoordinatorInfo[];
  placard: PlacardStyle;
  capacity: number;
  registered: number;
  tags: string[];
}

export const events: FestEvent[] = [
  {
    slug: "codesprint",
    name: "CodeSprint",
    category: "Coding",
    tagline: "Three hours. One bug-free finish line.",
    description:
      "A high-velocity competitive programming sprint across algorithmic puzzles of escalating difficulty.",
    longDescription:
      "CodeSprint is TECHNOVISTA's flagship competitive programming event. Solo coders race against the clock through a ladder of algorithmic problems — from warm-up array puzzles to gnarly graph and DP challenges. Live leaderboards keep the tension high until the final second.",
    venueId: "innovation-hub",
    date: "2025-03-14",
    time: "10:00 AM – 1:00 PM",
    durationHours: 3,
    rules: [
      "Individual participation only, no team entries.",
      "Languages allowed: C++, Java, Python, JavaScript.",
      "Internet access restricted to the judge platform.",
      "Plagiarism of any kind results in immediate disqualification.",
      "Ranking by problems solved, then by cumulative time.",
    ],
    difficulty: "Advanced",
    teamSize: "Individual",
    prizePool: "₹40,000",
    registrationDeadline: "2025-03-10",
    coordinators: [
      { name: "Aarav Mehta", role: "Event Lead", phone: "+91 98765 11001", email: "aarav.mehta@technovista.edu" },
      { name: "Diya Kapoor", role: "Judge Coordinator", phone: "+91 98765 11002", email: "diya.kapoor@technovista.edu" },
    ],
    placard: { icon: "Terminal", accent: "teal", variant: "digital", rotation: -2 },
    capacity: 150,
    registered: 112,
    tags: ["competitive programming", "algorithms", "solo"],
  },
  {
    slug: "ai-arena",
    name: "AI Arena",
    category: "AI/ML",
    tagline: "Train it. Tune it. Trust it on stage.",
    description:
      "A model-building showdown where teams race to the best validation score on a surprise dataset.",
    longDescription:
      "AI Arena drops teams into a freshly revealed dataset and a tight clock. Build, train, and tune a model that performs — then defend your approach in a five-minute lightning review with the judging panel. Creativity in feature engineering counts as much as raw accuracy.",
    venueId: "ai-research-center",
    date: "2025-03-14",
    time: "11:00 AM – 4:00 PM",
    durationHours: 5,
    rules: [
      "Teams of 2–3 members.",
      "Dataset revealed at the start of the slot, no pre-training allowed.",
      "Pre-built libraries permitted; pre-trained foundation models are not.",
      "Final submission includes a notebook and a 5-minute defence.",
      "Judged on validation score, methodology, and clarity of explanation.",
    ],
    difficulty: "Advanced",
    teamSize: "2–3 members",
    prizePool: "₹50,000",
    registrationDeadline: "2025-03-09",
    coordinators: [
      { name: "Kabir Suri", role: "Event Lead", phone: "+91 98765 11003", email: "kabir.suri@technovista.edu" },
    ],
    placard: { icon: "BrainCircuit", accent: "teal", variant: "digital", rotation: 3 },
    capacity: 60,
    registered: 47,
    tags: ["machine learning", "datasets", "teams"],
  },
  {
    slug: "hackforge",
    name: "HackForge",
    category: "Innovation",
    tagline: "24 hours. Zero sleep. One working prototype.",
    description:
      "An overnight build sprint where teams ship a working product prototype from a single open theme.",
    longDescription:
      "HackForge is the fest's marquee 24-hour hackathon. Teams pick a track — sustainability, campus life, fintech, or open innovation — and build a working prototype from scratch, fuelled by mentor check-ins, midnight snacks, and the occasional surprise twist announced at hour twelve.",
    venueId: "innovation-hub",
    date: "2025-03-15",
    time: "6:00 PM – 6:00 PM (next day)",
    durationHours: 24,
    rules: [
      "Teams of 3–4 members.",
      "All code must be written during the 24-hour window.",
      "Mentors available for check-ins every 4 hours.",
      "Final demo capped at 6 minutes plus 3 minutes of Q&A.",
      "Judged on innovation, technical execution, and real-world feasibility.",
    ],
    difficulty: "Intermediate",
    teamSize: "3–4 members",
    prizePool: "₹1,00,000",
    registrationDeadline: "2025-03-08",
    coordinators: [
      { name: "Ishaan Rao", role: "Event Lead", phone: "+91 98765 11004", email: "ishaan.rao@technovista.edu" },
      { name: "Meher Singh", role: "Logistics", phone: "+91 98765 11005", email: "meher.singh@technovista.edu" },
    ],
    placard: { icon: "Hammer", accent: "amber", variant: "banner", rotation: -3 },
    capacity: 100,
    registered: 88,
    tags: ["hackathon", "overnight", "prototypes"],
  },
  {
    slug: "robowars",
    name: "RoboWars",
    category: "Robotics",
    tagline: "Steel gladiators. One arena. No mercy.",
    description:
      "Remote-controlled combat robots face off in a reinforced arena until only one is left moving.",
    longDescription:
      "Teams bring battle-bots built to their own design within strict weight and power limits, then go head-to-head in a reinforced combat ring. Matches are decided by knockouts or judge scoring on aggression, control, and damage dealt across three intense rounds.",
    venueId: "robotics-lab",
    date: "2025-03-15",
    time: "2:00 PM – 7:00 PM",
    durationHours: 5,
    rules: [
      "Robot weight capped at 8kg, wireless control only.",
      "Weapons must pass a pre-match safety inspection.",
      "Matches consist of three 3-minute rounds.",
      "Bots that exit the arena boundary forfeit the round.",
      "Final decision rests with the chief referee.",
    ],
    difficulty: "Advanced",
    teamSize: "2–5 members",
    prizePool: "₹70,000",
    registrationDeadline: "2025-03-07",
    coordinators: [
      { name: "Veer Anand", role: "Arena Marshal", phone: "+91 98765 11006", email: "veer.anand@technovista.edu" },
    ],
    placard: { icon: "Bot", accent: "magenta", variant: "signboard", rotation: 2 },
    capacity: 32,
    registered: 24,
    tags: ["combat robotics", "engineering", "arena"],
  },
  {
    slug: "startup-summit",
    name: "Startup Summit",
    category: "Entrepreneurship",
    tagline: "Eight minutes to change a panel's mind.",
    description:
      "A founder-style pitch competition judged by a panel of investors, alumni, and faculty mentors.",
    longDescription:
      "Startup Summit invites student founders to pitch a real or conceptual venture to a panel of investors and alumni mentors. Each team gets eight minutes to present, followed by a sharp seven-minute grilling. The best pitches walk away with prize money and, often, real mentorship offers.",
    venueId: "startup-incubation-center",
    date: "2025-03-16",
    time: "10:00 AM – 2:00 PM",
    durationHours: 4,
    rules: [
      "Teams of up to 4 members.",
      "Pitch deck limited to 12 slides.",
      "8-minute pitch followed by 7-minute Q&A.",
      "Ideas may be pre-existing ventures or fresh concepts.",
      "Judged on problem clarity, market understanding, and execution plan.",
    ],
    difficulty: "Intermediate",
    teamSize: "Up to 4 members",
    prizePool: "₹60,000",
    registrationDeadline: "2025-03-09",
    coordinators: [
      { name: "Tara Bhandari", role: "Event Lead", phone: "+91 98765 11007", email: "tara.bhandari@technovista.edu" },
    ],
    placard: { icon: "Rocket", accent: "amber", variant: "poster", rotation: -2 },
    capacity: 40,
    registered: 31,
    tags: ["pitching", "startups", "investors"],
  },
  {
    slug: "treasure-hunt",
    name: "Treasure Hunt",
    category: "Adventure",
    tagline: "The whole campus is the puzzle.",
    description:
      "A campus-wide clue trail blending riddles, photo tasks, and a race against rival teams.",
    longDescription:
      "Treasure Hunt sends teams sprinting across every corner of campus, decoding riddles that lead from one landmark to the next. Expect cryptic clues, photo challenges at iconic spots, and a few decoy trails planted just to keep things interesting.",
    venueId: "central-plaza",
    date: "2025-03-14",
    time: "3:00 PM – 6:00 PM",
    durationHours: 3,
    rules: [
      "Teams of 4–6 members.",
      "Smartphones allowed only for the official clue-scanning app.",
      "All campus zones marked off-limits must be respected.",
      "First team to submit the final clue correctly wins.",
      "Tie-breaks decided by total checkpoint time.",
    ],
    difficulty: "All Levels",
    teamSize: "4–6 members",
    prizePool: "₹25,000",
    registrationDeadline: "2025-03-11",
    coordinators: [
      { name: "Nikhil Bose", role: "Trail Master", phone: "+91 98765 11008", email: "nikhil.bose@technovista.edu" },
    ],
    placard: { icon: "MapPinned", accent: "amber", variant: "notice", rotation: 4 },
    capacity: 200,
    registered: 165,
    tags: ["campus-wide", "riddles", "teams"],
  },
  {
    slug: "quiz-quest",
    name: "Quiz Quest",
    category: "Strategy",
    tagline: "Buzzers ready. Brains sharper.",
    description:
      "A multi-round general knowledge and tech quiz culminating in a rapid-fire buzzer final.",
    longDescription:
      "Quiz Quest runs through written prelims, an audio-visual round, and a tense rapid-fire buzzer final for the top six teams. Categories span science, technology, pop culture, and current affairs — rewarding breadth as much as speed.",
    venueId: "library-block",
    date: "2025-03-15",
    time: "11:00 AM – 1:30 PM",
    durationHours: 2.5,
    rules: [
      "Teams of 2 members.",
      "Prelims are written; top 6 teams advance to the buzzer final.",
      "No electronic devices permitted during any round.",
      "Negative marking applies in the buzzer final.",
      "Quizmaster's decision on disputed answers is final.",
    ],
    difficulty: "Intermediate",
    teamSize: "2 members",
    prizePool: "₹20,000",
    registrationDeadline: "2025-03-10",
    coordinators: [
      { name: "Riya Chandran", role: "Quizmaster", phone: "+91 98765 11009", email: "riya.chandran@technovista.edu" },
    ],
    placard: { icon: "Lightbulb", accent: "teal", variant: "board", rotation: -4 },
    capacity: 80,
    registered: 60,
    tags: ["quiz", "general knowledge", "buzzer round"],
  },
  {
    slug: "designathon",
    name: "Designathon",
    category: "Design",
    tagline: "From blank canvas to working prototype.",
    description:
      "A UI/UX design sprint where teams design and prototype a digital product against a live brief.",
    longDescription:
      "Designathon hands teams a fresh product brief and six hours to go from sketches to a clickable prototype. Judges weigh usability, visual craft, and how clearly the final walkthrough tells the product's story.",
    venueId: "innovation-hub",
    date: "2025-03-16",
    time: "9:00 AM – 3:00 PM",
    durationHours: 6,
    rules: [
      "Teams of 2–3 members.",
      "Any design tool permitted (Figma, Adobe XD, etc.).",
      "Brief revealed at the start; no pre-made templates allowed.",
      "Final submission is a clickable prototype plus a 4-minute walkthrough.",
      "Judged on usability, visual design, and storytelling.",
    ],
    difficulty: "Intermediate",
    teamSize: "2–3 members",
    prizePool: "₹35,000",
    registrationDeadline: "2025-03-10",
    coordinators: [
      { name: "Sana Iyer", role: "Event Lead", phone: "+91 98765 11010", email: "sana.iyer@technovista.edu" },
    ],
    placard: { icon: "PenTool", accent: "magenta", variant: "poster", rotation: 2 },
    capacity: 60,
    registered: 38,
    tags: ["ui/ux", "prototyping", "design sprint"],
  },
  {
    slug: "bgmi-championship",
    name: "BGMI Championship",
    category: "Gaming",
    tagline: "Drop in. Squad up. Take the chicken dinner.",
    description:
      "A squad-based BGMI tournament across multiple maps, scored on placement and eliminations.",
    longDescription:
      "Sixteen squads drop into a multi-match BGMI tournament spanning Erangel and Miramar. Points are scored across placement and eliminations, with the top squads returning for a packed grand-finale match on the big screen at the Sports Arena.",
    venueId: "sports-arena",
    date: "2025-03-15",
    time: "4:00 PM – 9:00 PM",
    durationHours: 5,
    rules: [
      "Squads of 4 members, mobile only.",
      "Custom room codes shared 15 minutes before each match.",
      "Use of emulators or third-party tools leads to disqualification.",
      "Points awarded for placement and per elimination.",
      "Grand finale is the top 16 squads after 3 qualifying matches.",
    ],
    difficulty: "All Levels",
    teamSize: "Squad of 4",
    prizePool: "₹45,000",
    registrationDeadline: "2025-03-11",
    coordinators: [
      { name: "Yash Oberoi", role: "Tournament Admin", phone: "+91 98765 11011", email: "yash.oberoi@technovista.edu" },
    ],
    placard: { icon: "Gamepad2", accent: "magenta", variant: "digital", rotation: -3 },
    capacity: 64,
    registered: 64,
    tags: ["esports", "mobile gaming", "squad"],
  },
  {
    slug: "valorant-clash",
    name: "Valorant Clash",
    category: "Gaming",
    tagline: "Five agents. One bracket. No respawns wasted.",
    description:
      "A 5v5 single-elimination Valorant bracket running on LAN at the Student Activity Center.",
    longDescription:
      "Sixteen teams battle through a single-elimination LAN bracket on the SAC's dedicated gaming floor. Best-of-one matches keep the group stage tense; the semis and final switch to best-of-three under stage lighting and a live shoutcaster.",
    venueId: "student-activity-center",
    date: "2025-03-16",
    time: "12:00 PM – 8:00 PM",
    durationHours: 8,
    rules: [
      "Teams of 5 members plus 1 substitute.",
      "LAN setup only, personal peripherals allowed.",
      "Group stage is best-of-one; semis and final are best-of-three.",
      "Agent picks locked once submitted at veto.",
      "Tournament admin's ruling on disputes is final.",
    ],
    difficulty: "Advanced",
    teamSize: "5 + 1 substitute",
    prizePool: "₹50,000",
    registrationDeadline: "2025-03-10",
    coordinators: [
      { name: "Arjun Vohra", role: "Tournament Admin", phone: "+91 98765 11012", email: "arjun.vohra@technovista.edu" },
    ],
    placard: { icon: "Swords", accent: "magenta", variant: "digital", rotation: 3 },
    capacity: 80,
    registered: 71,
    tags: ["esports", "LAN", "bracket"],
  },
  {
    slug: "data-science-challenge",
    name: "Data Science Challenge",
    category: "AI/ML",
    tagline: "Messy data in. Clean insight out.",
    description:
      "Teams clean, analyse, and visualize a deliberately messy real-world dataset against a business brief.",
    longDescription:
      "This is data science in the wild: a deliberately messy dataset, a vague business question, and four hours to produce a clear, defensible answer. Strong teams spend as much time questioning the data as modelling it.",
    venueId: "ai-research-center",
    date: "2025-03-16",
    time: "9:00 AM – 1:00 PM",
    durationHours: 4,
    rules: [
      "Teams of 2–4 members.",
      "Dataset and business brief revealed simultaneously.",
      "Any analysis stack permitted (Python, R, SQL, BI tools).",
      "Final submission includes a one-page insight summary.",
      "Judged on analytical rigor, clarity, and actionability of insights.",
    ],
    difficulty: "Intermediate",
    teamSize: "2–4 members",
    prizePool: "₹30,000",
    registrationDeadline: "2025-03-09",
    coordinators: [
      { name: "Pooja Nanda", role: "Event Lead", phone: "+91 98765 11013", email: "pooja.nanda@technovista.edu" },
    ],
    placard: { icon: "ChartSpline", accent: "teal", variant: "board", rotation: -2 },
    capacity: 50,
    registered: 33,
    tags: ["data science", "analytics", "case study"],
  },
  {
    slug: "chess-masters",
    name: "Chess Masters",
    category: "Strategy",
    tagline: "Sixty-four squares. One champion.",
    description:
      "A Swiss-format rapid chess tournament open to every skill level on campus.",
    longDescription:
      "Chess Masters runs a seven-round Swiss-format rapid tournament with a 10+5 time control. The Library Block's reading hall transforms into a hushed, candle-lit competition floor for the day, with boards ranked from the campus's strongest players down.",
    venueId: "library-block",
    date: "2025-03-14",
    time: "9:00 AM – 5:00 PM",
    durationHours: 8,
    rules: [
      "Individual participation only.",
      "Time control: 10 minutes + 5 second increment.",
      "Standard FIDE rules apply for touch-move and illegal moves.",
      "Swiss pairing across 7 rounds.",
      "Tiebreaks by Buchholz score.",
    ],
    difficulty: "All Levels",
    teamSize: "Individual",
    prizePool: "₹15,000",
    registrationDeadline: "2025-03-11",
    coordinators: [
      { name: "Devika Rao", role: "Chief Arbiter", phone: "+91 98765 11014", email: "devika.rao@technovista.edu" },
    ],
    placard: { icon: "Crown", accent: "amber", variant: "board", rotation: 2 },
    capacity: 100,
    registered: 76,
    tags: ["chess", "swiss format", "individual"],
  },
  {
    slug: "debate-clash",
    name: "Debate Clash",
    category: "Culture",
    tagline: "Two sides. One motion. No middle ground.",
    description:
      "A British Parliamentary-style debate tournament under the lights of the Open Air Auditorium.",
    longDescription:
      "Debate Clash brings British Parliamentary format to the amphitheatre stage. Four teams per house battle through prepared and impromptu motions across the day, building to a closing-night final judged by a panel of alumni debaters.",
    venueId: "open-air-auditorium",
    date: "2025-03-15",
    time: "5:00 PM – 9:00 PM",
    durationHours: 4,
    rules: [
      "Teams of 2 members, British Parliamentary format.",
      "Motions for early rounds prepared in advance; later rounds impromptu.",
      "15-minute preparation time for impromptu motions.",
      "Points of Information permitted during speeches.",
      "Adjudicator panel's ranking is final.",
    ],
    difficulty: "Intermediate",
    teamSize: "2 members",
    prizePool: "₹20,000",
    registrationDeadline: "2025-03-10",
    coordinators: [
      { name: "Naina Joseph", role: "Chief Adjudicator", phone: "+91 98765 11015", email: "naina.joseph@technovista.edu" },
    ],
    placard: { icon: "Mic2", accent: "magenta", variant: "banner", rotation: -2 },
    capacity: 64,
    registered: 40,
    tags: ["debate", "british parliamentary", "amphitheatre"],
  },
  {
    slug: "innovation-expo",
    name: "Innovation Expo",
    category: "Innovation",
    tagline: "Walk the floor. Meet the makers.",
    description:
      "An exhibition of student-built hardware and software projects, judged live by a roaming panel.",
    longDescription:
      "Innovation Expo turns the Innovation Hub's atrium into a working showroom. Teams set up stalls to demo hardware builds, apps, and research projects to a roaming judging panel and a curious public crowd throughout the day.",
    venueId: "innovation-hub",
    date: "2025-03-16",
    time: "10:00 AM – 5:00 PM",
    durationHours: 7,
    rules: [
      "Teams of 1–5 members.",
      "Projects must be substantially built before the fest.",
      "Each stall gets a 2m x 1m table and power access.",
      "Judges visit stalls on a rolling schedule throughout the day.",
      "Public choice award decided by visitor voting.",
    ],
    difficulty: "All Levels",
    teamSize: "1–5 members",
    prizePool: "₹35,000",
    registrationDeadline: "2025-03-08",
    coordinators: [
      { name: "Rohan Pillai", role: "Expo Curator", phone: "+91 98765 11016", email: "rohan.pillai@technovista.edu" },
    ],
    placard: { icon: "Sparkles", accent: "amber", variant: "poster", rotation: 3 },
    capacity: 70,
    registered: 52,
    tags: ["exhibition", "hardware", "showcase"],
  },
  {
    slug: "webathon",
    name: "Webathon",
    category: "Coding",
    tagline: "Ship a full website before the timer ships you.",
    description:
      "A timed full-stack web development challenge built and deployed live against a fresh brief.",
    longDescription:
      "Webathon hands teams a fresh client-style brief and eight hours to design, build, and deploy a working website. Bonus points for accessibility, performance, and a deployed link that actually works when judges click it live.",
    venueId: "innovation-hub",
    date: "2025-03-15",
    time: "10:00 AM – 6:00 PM",
    durationHours: 8,
    rules: [
      "Teams of 2–3 members.",
      "Any framework or stack permitted.",
      "Site must be deployed to a public URL by the deadline.",
      "Use of starter templates must be disclosed.",
      "Judged on functionality, design, performance, and accessibility.",
    ],
    difficulty: "Intermediate",
    teamSize: "2–3 members",
    prizePool: "₹30,000",
    registrationDeadline: "2025-03-09",
    coordinators: [
      { name: "Simran Dutta", role: "Event Lead", phone: "+91 98765 11017", email: "simran.dutta@technovista.edu" },
    ],
    placard: { icon: "Globe", accent: "teal", variant: "digital", rotation: -3 },
    capacity: 60,
    registered: 45,
    tags: ["web development", "deployment", "full-stack"],
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);
export const getEventsByVenue = (venueId: string) =>
  events.filter((e) => e.venueId === venueId);
