export interface MovieInspiration {
  id: string;
  title: string;
  character: string;
  qualities: string[];
  chapterId: ChapterId;
  accentHex: string;
  motifLabel: string;
  sceneImage: string;
  titleStyle:
    | "interstellar"
    | "inception"
    | "ironman"
    | "strange"
    | "darkknight"
    | "godfather"
    | "captain"
    | "dune"
    | "panther"
    | "shawshank"
    | "prestige";
}

export type ChapterId =
  | "opening"
  | "coincidence"
  | "intelligence"
  | "guardian"
  | "family"
  | "destiny"
  | "constant"
  | "journey"
  | "finale";

export interface ChapterConfig {
  id: ChapterId;
  indexLabel: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  movies: string[];
  accentColor: string;
  bgTone: string;
  audioTrackKey: AudioChapterKey;
}

export type AudioChapterKey =
  | "opening"
  | "coincidence"
  | "intelligence"
  | "guardian"
  | "family"
  | "destiny"
  | "constant"
  | "journey"
  | "finale";

export interface AudioTrackConfig {
  key: AudioChapterKey;
  label: string;
  inspiration: string;
  /**
   * Audio file path in /public/audio.
   * Plays a trimmed peak highlight window [clipStartSec, clipStartSec + clipDurationSec].
   */
  src: string;
  clipStartSec: number;
  clipDurationSec: number;
  baseFreq: number;
  chordRatios: number[];
  pulseMode: "tick" | "drone" | "shimmer" | "percussion" | "warm" | "wind";
  tempoBpm: number;
}

export const EXPERIENCE_META = {
  projectTitle: "PROJECT KEDAR",
  recipientName: "KEDAR SONEJI",
  recipientFirstName: "Kedar",
  creatorName: "Mayur Tanna",
  creatorSignature: "— Mayur",
  birthdayDate: "December 3",
  tagline: "Some bonds are beyond timelines.",
  photo: {
    src: "/images/kedar/kedar-mountain.jpg",
    alt: "Kedar Soneji standing before orange and yellow mountain tents, waving toward the camera",
    caption: "In the valleys where the air is clear and the horizon is wide open.",
  },
} as const;

export const FRANCE_JOURNEY_CONFIG = {
  /**
   * Easily editable France / upcoming journey text.
   * Keep phrasing hopeful and open-ended while visa formalities are pending.
   */
  statusNote: "A Horizon Taking Shape",
  locationHint: "Mountains → Beyond Borders (France)",
  openingLine: "Some journeys are meant to take us further than we ever imagined.",
  francePossibilityLine:
    "Perhaps February or March will bring a new chapter, a new country, new opportunities, and an entirely different horizon.",
  wishingLine:
    "Until then, here's wishing you endless adventures, beautiful opportunities, and a future as extraordinary as the person you are.",
  exploreLine: "Go explore the world, Kedar.\nThere is so much waiting for you.",
  closingDistanceLine:
    "Distance may change the geography of our lives.\nBut it will never change the place you hold in mine.",
} as const;

export const MOVIE_INSPIRATIONS: MovieInspiration[] = [
  {
    id: "interstellar",
    title: "INTERSTELLAR",
    character: "Cooper",
    qualities: ["Intelligence", "Emotional Depth", "Consistency", "Being a Constant"],
    chapterId: "coincidence",
    accentHex: "#60a5fa",
    motifLabel: "Gravitational Horizon",
    sceneImage: "/images/scenes/interstellar-cooper.jpg",
    titleStyle: "interstellar",
  },
  {
    id: "inception",
    title: "INCEPTION",
    character: "Dom Cobb",
    qualities: ["Strategic Thinking", "Creativity", "Observation", "Intelligence"],
    chapterId: "coincidence",
    accentHex: "#93c5fd",
    motifLabel: "Folded Architecture",
    sceneImage: "/images/scenes/inception-cobb.jpg",
    titleStyle: "inception",
  },
  {
    id: "iron-man",
    title: "IRON MAN",
    character: "Tony Stark",
    qualities: ["Intelligence", "Confidence", "Innovation", "Brilliance"],
    chapterId: "intelligence",
    accentHex: "#38bdf8",
    motifLabel: "Holographic Core",
    sceneImage: "/images/scenes/ironman-stark.jpg",
    titleStyle: "ironman",
  },
  {
    id: "doctor-strange",
    title: "DOCTOR STRANGE",
    character: "Stephen Strange",
    qualities: ["Elegance", "Composure", "Analytical Thinking", "Sophistication"],
    chapterId: "intelligence",
    accentHex: "#f59e0b",
    motifLabel: "Astral Geometry",
    sceneImage: "/images/scenes/doctor-strange.svg",
    titleStyle: "strange",
  },
  {
    id: "dark-knight",
    title: "THE DARK KNIGHT",
    character: "Bruce Wayne",
    qualities: ["Protection", "Responsibility", "Courage", "Silent Presence"],
    chapterId: "guardian",
    accentHex: "#94a3b8",
    motifLabel: "Silent Watch",
    sceneImage: "/images/scenes/dark-knight-wayne.jpg",
    titleStyle: "darkknight",
  },
  {
    id: "godfather",
    title: "The Godfather",
    character: "Don Vito Corleone",
    qualities: ["Loyalty", "Family", "Respect", "Wisdom"],
    chapterId: "family",
    accentHex: "#d4af37",
    motifLabel: "Code of Honor",
    sceneImage: "/images/scenes/godfather-corleone.jpg",
    titleStyle: "godfather",
  },
  {
    id: "captain-america",
    title: "CAPTAIN AMERICA",
    character: "Steve Rogers",
    qualities: ["Brotherhood", "Integrity", "Loyalty", "Unwavering Steadfastness"],
    chapterId: "family",
    accentHex: "#60a5fa",
    motifLabel: "Steadfast Shield",
    sceneImage: "/images/scenes/captain-america-rogers.jpg",
    titleStyle: "captain",
  },
  {
    id: "dune",
    title: "DUNE",
    character: "Paul Atreides",
    qualities: ["Destiny", "Courage", "Leadership", "Unclaimed Potential"],
    chapterId: "destiny",
    accentHex: "#eab308",
    motifLabel: "Golden Horizon",
    sceneImage: "/images/scenes/dune-paul.jpg",
    titleStyle: "dune",
  },
  {
    id: "prestige",
    title: "THE PRESTIGE",
    character: "Alfred Borden",
    qualities: ["Dedication", "Discipline", "Commitment", "Quiet Craft"],
    chapterId: "constant",
    accentHex: "#d97706",
    motifLabel: "Clockwork Precision",
    sceneImage: "/images/scenes/prestige-borden.jpg",
    titleStyle: "prestige",
  },
  {
    id: "shawshank",
    title: "THE SHAWSHANK REDEMPTION",
    character: "Andy Dufresne",
    qualities: ["Resilience", "Hope", "Patience", "Inner Strength"],
    chapterId: "constant",
    accentHex: "#fde68a",
    motifLabel: "Unbroken Light",
    sceneImage: "/images/scenes/shawshank-dufresne.svg",
    titleStyle: "shawshank",
  },
  {
    id: "black-panther",
    title: "BLACK PANTHER",
    character: "T'Challa",
    qualities: ["Dignity", "Humility", "Leadership", "Grace"],
    chapterId: "constant",
    accentHex: "#a78bfa",
    motifLabel: "Sovereign Grace",
    sceneImage: "/images/scenes/black-panther-tchalla.jpg",
    titleStyle: "panther",
  },
];

export const CHAPTERS: ChapterConfig[] = [
  {
    id: "opening",
    indexLabel: "00",
    shortTitle: "The Opening",
    fullTitle: "Prologue — The Opening",
    subtitle: "December 3",
    movies: ["Interstellar"],
    accentColor: "#d4af37",
    bgTone: "#03050a",
    audioTrackKey: "opening",
  },
  {
    id: "coincidence",
    indexLabel: "01",
    shortTitle: "Coincidence",
    fullTitle: "A Coincidence Called Destiny",
    subtitle: "Same City. Uncrossed Paths. One Ordinary Day.",
    movies: ["Interstellar", "Inception"],
    accentColor: "#60a5fa",
    bgTone: "#050914",
    audioTrackKey: "coincidence",
  },
  {
    id: "intelligence",
    indexLabel: "02",
    shortTitle: "Intelligence",
    fullTitle: "The Intelligence",
    subtitle: "Mind, Precision & Architecture",
    movies: ["Interstellar", "Iron Man", "Inception", "Doctor Strange"],
    accentColor: "#38bdf8",
    bgTone: "#040b16",
    audioTrackKey: "intelligence",
  },
  {
    id: "guardian",
    indexLabel: "03",
    shortTitle: "The Guardian",
    fullTitle: "The Guardian",
    subtitle: "Strength Without Applause",
    movies: ["The Dark Knight Trilogy"],
    accentColor: "#94a3b8",
    bgTone: "#050608",
    audioTrackKey: "guardian",
  },
  {
    id: "family",
    indexLabel: "04",
    shortTitle: "Code of Family",
    fullTitle: "The Code of Family",
    subtitle: "Beyond Blood. Built by Loyalty.",
    movies: ["The Godfather", "Captain America"],
    accentColor: "#d4af37",
    bgTone: "#0b0805",
    audioTrackKey: "family",
  },
  {
    id: "destiny",
    indexLabel: "05",
    shortTitle: "The Destiny",
    fullTitle: "The Destiny",
    subtitle: "Vastness Within",
    movies: ["Dune"],
    accentColor: "#eab308",
    bgTone: "#110b04",
    audioTrackKey: "destiny",
  },
  {
    id: "constant",
    indexLabel: "06",
    shortTitle: "The Constant",
    fullTitle: "The Constant",
    subtitle: "Enduring Worth Across Timelines",
    movies: ["Interstellar", "The Prestige", "The Shawshank Redemption", "Black Panther"],
    accentColor: "#f59e0b",
    bgTone: "#06060d",
    audioTrackKey: "constant",
  },
  {
    id: "journey",
    indexLabel: "07",
    shortTitle: "Final Journey",
    fullTitle: "The Final Journey",
    subtitle: "From Cosmos to the Peaks",
    movies: ["Interstellar", "Mountains", "France Horizon"],
    accentColor: "#93c5fd",
    bgTone: "#060b12",
    audioTrackKey: "journey",
  },
  {
    id: "finale",
    indexLabel: "08",
    shortTitle: "Birthday Note",
    fullTitle: "Happy Birthday, Kedar",
    subtitle: "With Love, Respect & Gratitude",
    movies: ["All Timelines"],
    accentColor: "#d4af37",
    bgTone: "#03050a",
    audioTrackKey: "finale",
  },
];

export const CHAPTER_CONTENT = {
  opening: {
    preludeLines: [
      "Some stories are written.",
      "Some are discovered.",
      "And some are simply destined.",
    ],
    dateLine: "On December 3, a universe celebrates someone extraordinary.",
    ctaLabel: "ENTER EXPERIENCE",
    skipLabel: "Skip Intro",
  },
  coincidence: {
    timelineBeats: [
      {
        marker: "ORIGIN",
        title: "Parallel Coordinates",
        text: "Two people.\nOne hometown.\nThe same city.\nAnd somehow, two paths that never crossed.",
      },
      {
        marker: "CONVERGENCE",
        title: "First Company Documentation",
        text: "Until one ordinary day.\nDuring the documentation of our first company.\nLife decided to introduce us.",
      },
      {
        marker: "GRAVITY",
        title: "The Quiet Shift",
        text: "Funny how the most extraordinary people sometimes enter our lives through the most ordinary moments.",
      },
    ],
  },
  intelligence: {
    headline:
      "Some minds don't just understand the world.\nThey see possibilities others haven't imagined yet.",
    lenses: [
      {
        id: "stark",
        movie: "Iron Man — Tony Stark",
        label: "Innovation & Brilliance",
        detail: "Clarity under pressure, sharp intuition, and solutions built before others finish naming the problem.",
      },
      {
        id: "strange",
        movie: "Doctor Strange — Stephen Strange",
        label: "Elegance & Composure",
        detail: "Analytical calm that sees patterns across complexity with quiet sophistication.",
      },
      {
        id: "cobb",
        movie: "Inception — Dom Cobb",
        label: "Strategic Observation",
        detail: "Reading layers beneath the surface—architectural precision in thought and action.",
      },
      {
        id: "cooper",
        movie: "Interstellar — Cooper",
        label: "Depth & Steadiness",
        detail: "Curiosity anchored by heart; intelligence that never loses sight of the people it protects.",
      },
    ],
  },
  guardian: {
    lead: "Every universe has its protector.",
    body: "Some heroes wear capes.\nSome carry responsibilities.\nAnd some simply show up when you need them the most.",
    closing: "For me, that person has always been Kedar.",
    pillars: [
      {
        label: "Presence",
        description: "Standing steady through career storms, transitions, and unfamiliar roads without ever asking for credit.",
      },
      {
        label: "Generosity",
        description: "Supporting financially, mentally, and emotionally—turning heavy seasons into paths forward.",
      },
      {
        label: "Courage",
        description: "Quiet, reliable strength that shows up first and stays long after the noise fades.",
      },
    ],
  },
  family: {
    mainStatement:
      "Family isn't always about sharing the same blood.\nSometimes, it's about sharing the same heart.",
    secondStatement:
      "Blood may introduce people.\nBut loyalty, trust, and countless little acts of kindness make someone family.",
    closingStatement:
      "Somewhere between friendship and brotherhood, you became something I cannot describe with a single word.",
  },
  destiny: {
    statements: [
      "Every person carries an entire universe of possibilities within them.",
      "Never underestimate the person you are becoming.",
      "You don't need to be someone else to become extraordinary. Just keep being unapologetically yourself.",
    ],
  },
  constant: {
    opening:
      "Time changes.\nPlaces change.\nPeople take different roads.\nBut some connections remain constant.",
    middle: "In every version of my life, I'm grateful that one of those constants is you.",
    centralTruth:
      "You don't have to prove your worth to the world, Kedar.\n\nThe people who genuinely see you already know how extraordinary you are.",
    resonances: [
      {
        movie: "Interstellar",
        trait: "The Constant",
        note: "An anchor unaffected by distance or shifting orbits.",
      },
      {
        movie: "The Prestige",
        trait: "Dedication & Craft",
        note: "Quiet discipline and commitment that never seeks cheap applause.",
      },
      {
        movie: "The Shawshank Redemption",
        trait: "Resilience & Hope",
        note: "Unbroken inner strength that keeps light alive through every season.",
      },
      {
        movie: "Black Panther",
        trait: "Dignity & Grace",
        note: "Humility paired with quiet nobility in how you treat others.",
      },
    ],
  },
  finale: {
    title: "Happy Birthday, Kedar.",
    paragraphs: [
      "To the person who became family without ever needing to share my surname.",
      "Thank you for every little thing.\nFor showing up.\nFor believing.\nFor helping.\nFor making difficult days a little easier.",
      "I don't know what destiny had planned when it made our paths cross.",
      "But I know one thing.",
      "If I could choose some people to have in every version of my life, across every universe, every timeline, and every possible reality...",
      "You would always be one of them.",
      "Have the most extraordinary year ahead.",
      "With love, respect, and endless gratitude.",
    ],
    signature: "— Mayur",
    epilogue: "Some bonds are beyond timelines.",
    replayLabel: "Replay Experience",
  },
} as const;

export const AUDIO_CONFIG = {
  defaultVolume: 0.65,
  crossfadeSeconds: 1.4,
  attribution: "Orchestral scores by Scott Buckley (scottbuckley.com.au) · Licensed under CC BY 4.0",
  tracks: [
    {
      key: "opening",
      label: "Aphelion (25s Climax)",
      inspiration: "Interstellar — Cosmic Overture",
      src: "/audio/00-opening-cosmos.mp3",
      clipStartSec: 215,
      clipDurationSec: 25,
      baseFreq: 65.41,
      chordRatios: [1, 1.5, 2, 3],
      pulseMode: "drone",
      tempoBpm: 54,
    },
    {
      key: "coincidence",
      label: "Signal To Noise (25s Climax)",
      inspiration: "Interstellar + Inception — Convergence",
      src: "/audio/01-coincidence-orbit.mp3",
      clipStartSec: 180,
      clipDurationSec: 25,
      baseFreq: 73.42,
      chordRatios: [1, 1.5, 2.25, 3],
      pulseMode: "tick",
      tempoBpm: 60,
    },
    {
      key: "intelligence",
      label: "Catalyst (25s Climax)",
      inspiration: "Iron Man + Doctor Strange + Inception",
      src: "/audio/02-intelligence-astral.mp3",
      clipStartSec: 142,
      clipDurationSec: 25,
      baseFreq: 82.41,
      chordRatios: [1, 1.25, 1.5, 2.5],
      pulseMode: "shimmer",
      tempoBpm: 72,
    },
    {
      key: "guardian",
      label: "The Long Dark (25s Climax)",
      inspiration: "The Dark Knight — Silent Watch",
      src: "/audio/03-guardian-night.mp3",
      clipStartSec: 225,
      clipDurationSec: 25,
      baseFreq: 55.0,
      chordRatios: [1, 1.5, 2, 2.4],
      pulseMode: "drone",
      tempoBpm: 50,
    },
    {
      key: "family",
      label: "Solace (25s Climax)",
      inspiration: "The Godfather + Captain America — Brotherhood",
      src: "/audio/04-family-honor.mp3",
      clipStartSec: 182,
      clipDurationSec: 25,
      baseFreq: 65.41,
      chordRatios: [1, 1.25, 1.5, 1.875],
      pulseMode: "warm",
      tempoBpm: 58,
    },
    {
      key: "destiny",
      label: "Sentinel — Vocal Epic (25s Climax)",
      inspiration: "Dune — Desert Chant & Horizon",
      src: "/audio/05-destiny-desert.mp3",
      clipStartSec: 112,
      clipDurationSec: 25,
      baseFreq: 58.27,
      chordRatios: [1, 1.5, 2, 2.667],
      pulseMode: "wind",
      tempoBpm: 64,
    },
    {
      key: "constant",
      label: "Amberlight (25s Climax)",
      inspiration: "The Prestige + Shawshank + Black Panther",
      src: "/audio/06-constant-time.mp3",
      clipStartSec: 145,
      clipDurationSec: 25,
      baseFreq: 69.3,
      chordRatios: [1, 1.25, 1.5, 2.25],
      pulseMode: "percussion",
      tempoBpm: 62,
    },
    {
      key: "journey",
      label: "Echoes Of Home (25s Climax)",
      inspiration: "Mountains + Interstellar + New Horizons",
      src: "/audio/07-journey-peaks.mp3",
      clipStartSec: 150,
      clipDurationSec: 25,
      baseFreq: 73.42,
      chordRatios: [1, 1.25, 1.5, 2],
      pulseMode: "warm",
      tempoBpm: 56,
    },
    {
      key: "finale",
      label: "Chasing Daylight (25s Climax)",
      inspiration: "Beyond Timelines — Resolution",
      src: "/audio/08-finale-timelines.mp3",
      clipStartSec: 140,
      clipDurationSec: 25,
      baseFreq: 65.41,
      chordRatios: [1, 1.25, 1.5, 2, 2.5],
      pulseMode: "warm",
      tempoBpm: 52,
    },
  ] satisfies AudioTrackConfig[],
} as const;

