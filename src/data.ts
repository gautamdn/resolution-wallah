import type {
  AnchorPreset,
  Archetype,
  CardTheme,
  FocusArea,
  TagOption,
  Tradeoff,
  VibeOption,
} from "./types";

export const STORAGE_KEY = "resolution-wallah:v1";

export const VIBES: VibeOption[] = [
  {
    id: "climb",
    title: "Relentless climb",
    blurb: "Hard miles. Few excuses. You kept going uphill.",
    mark: "▲",
  },
  {
    id: "rebuild",
    title: "Quiet rebuild",
    blurb: "You put pieces back without announcing it.",
    mark: "◌",
  },
  {
    id: "sparks",
    title: "Scattered sparks",
    blurb: "Lots of starts. Some of them still glowing.",
    mark: "✦",
  },
  {
    id: "twist",
    title: "Plot twist",
    blurb: "The year refused the outline you wrote.",
    mark: "↯",
  },
  {
    id: "orbit",
    title: "Steady orbit",
    blurb: "Same sun, cleaner laps. Consistency did the work.",
    mark: "◎",
  },
  {
    id: "gas",
    title: "All gas, no brakes",
    blurb: "You said yes first and recovered later.",
    mark: "»",
  },
];

export const ENERGY_GIVERS: TagOption[] = [
  { id: "training", label: "Training blocks" },
  { id: "shipping", label: "Shipping work" },
  { id: "people", label: "People I love" },
  { id: "sleep", label: "Real sleep" },
  { id: "outdoors", label: "Being outside" },
  { id: "craft", label: "Deep craft" },
  { id: "money-moves", label: "Money moves" },
  { id: "travel", label: "A trip that landed" },
  { id: "mornings", label: "Protected mornings" },
];

export const ENERGY_DRAINERS: TagOption[] = [
  { id: "scroll", label: "Endless scroll" },
  { id: "vague", label: "Vague goals" },
  { id: "meetings", label: "Calendar soup" },
  { id: "late-nights", label: "Late-night sprints" },
  { id: "people-please", label: "People-pleasing" },
  { id: "no-plan", label: "No finish line" },
  { id: "comparison", label: "Comparison" },
  { id: "overcommit", label: "Overcommitting" },
  { id: "skipped-rest", label: "Skipped rest" },
];

export const FOCUS_AREAS: FocusArea[] = [
  { id: "fitness", label: "Fitness & Endurance", short: "Fitness", emoji: "🏁" },
  { id: "build", label: "Build & Ship", short: "Build", emoji: "🛠️" },
  { id: "career", label: "Career Leap", short: "Career", emoji: "📈" },
  { id: "family", label: "Family & Presence", short: "Family", emoji: "🏡" },
  { id: "craft", label: "Craft & Learning", short: "Craft", emoji: "✍️" },
  { id: "money", label: "Money & Bets", short: "Money", emoji: "💠" },
  { id: "travel", label: "Travel & Adventure", short: "Travel", emoji: "🧭" },
  { id: "health", label: "Health & Sleep", short: "Health", emoji: "🌙" },
];

export const TRADEOFFS: Tradeoff[] = [
  {
    id: "race-date",
    prompt: "How do you want the body work to land?",
    left: "Book a real race date",
    right: "Keep workouts flexible",
    leftHint: "A date on the calendar",
    rightHint: "Room to move",
  },
  {
    id: "bold-bet",
    prompt: "Where does your ambition sit?",
    left: "Ship 1 bold bet",
    right: "Stack 3 steady habits",
    leftHint: "One swing that counts",
    rightHint: "Compound quietly",
  },
  {
    id: "deadline",
    prompt: "Who gets to see the finish line?",
    left: "Public deadline",
    right: "Quiet grind",
    leftHint: "Say it out loud",
    rightHint: "Keep the receipts private",
  },
  {
    id: "clock",
    prompt: "When does the real work happen?",
    left: "Protect mornings",
    right: "Late-night sprints",
    leftHint: "First light, first reps",
    rightHint: "After the house goes quiet",
  },
  {
    id: "focus-cut",
    prompt: "How tight is the aperture?",
    left: "Cut good things for great",
    right: "Stay open to surprises",
    leftHint: "Fewer doors, better rooms",
    rightHint: "Leave a window cracked",
  },
  {
    id: "scoreboard",
    prompt: "How will you know it's working?",
    left: "Track weekly numbers",
    right: "Judge by big milestones",
    leftHint: "A scoreboard every Sunday",
    rightHint: "The peaks tell the story",
  },
];

export const ANCHOR_PRESETS: AnchorPreset[] = [
  { id: "hyrox", focusId: "fitness", title: "Race HYROX", emoji: "🏁", defaultDate: "2027-04-01" },
  { id: "half", focusId: "fitness", title: "Run a half marathon", emoji: "🏃", defaultDate: "2027-05-10" },
  { id: "5k-pr", focusId: "fitness", title: "Hit a 5K PR", emoji: "⏱️", defaultDate: "2027-03-21" },
  { id: "century", focusId: "fitness", title: "Ride a metric century", emoji: "🚴", defaultDate: "2027-06-12" },
  { id: "launch-app", focusId: "build", title: "Ship & launch my app", emoji: "🚀", defaultDate: "2027-03-15" },
  { id: "essays", focusId: "build", title: "Publish 12 essays", emoji: "📰", defaultDate: "2027-12-01" },
  { id: "oss", focusId: "build", title: "Open-source a useful tool", emoji: "📦", defaultDate: "2027-06-30" },
  { id: "role", focusId: "career", title: "Land the role I want", emoji: "🎯", defaultDate: "2027-06-01" },
  { id: "case-study", focusId: "career", title: "Ship a portfolio case study", emoji: "🗂️", defaultDate: "2027-02-28" },
  { id: "promo-talk", focusId: "career", title: "Have the promotion conversation", emoji: "🗣️", defaultDate: "2027-03-31" },
  { id: "dinner", focusId: "family", title: "Host a monthly dinner", emoji: "🍽️", defaultDate: "2027-01-25" },
  { id: "sundays", focusId: "family", title: "Phone-free Sundays, locked in", emoji: "📵", defaultDate: "2027-02-07" },
  { id: "family-trip", focusId: "family", title: "Take the family trip", emoji: "🧳", defaultDate: "2027-07-18" },
  { id: "course-ship", focusId: "craft", title: "Finish a course and ship a project", emoji: "🎓", defaultDate: "2027-04-30" },
  { id: "books", focusId: "craft", title: "Read 12 books", emoji: "📚", defaultDate: "2027-12-15" },
  { id: "songs", focusId: "craft", title: "Learn to play 5 songs", emoji: "🎸", defaultDate: "2027-08-20" },
  { id: "savings", focusId: "money", title: "Hit the savings number", emoji: "🏦", defaultDate: "2027-12-31" },
  { id: "side-income", focusId: "money", title: "Launch a side-income experiment", emoji: "🧪", defaultDate: "2027-03-01" },
  { id: "money-leak", focusId: "money", title: "Close one money leak", emoji: "✂️", defaultDate: "2027-01-31" },
  { id: "new-country", focusId: "travel", title: "Visit a new country", emoji: "✈️", defaultDate: "2027-09-12" },
  { id: "book-trip", focusId: "travel", title: "Book the trip with a real date", emoji: "🗺️", defaultDate: "2027-02-14" },
  { id: "quarter-adventure", focusId: "travel", title: "One adventure each quarter", emoji: "⛰️", defaultDate: "2027-03-28" },
  { id: "lights-out", focusId: "health", title: "Lights out by 11 for 30 days", emoji: "🌙", defaultDate: "2027-01-31" },
  { id: "physical", focusId: "health", title: "Book the annual physical", emoji: "🩺", defaultDate: "2027-02-20" },
  { id: "no-scroll", focusId: "health", title: "No-scroll mornings for 21 days", emoji: "☀️", defaultDate: "2027-01-21" },
];

export const ARCHETYPES: Archetype[] = [
  {
    id: "finisher",
    name: "The Date-Locked Finisher",
    line: "You put a date on the wall and run toward it.",
    emoji: "📌",
  },
  {
    id: "quiet-builder",
    name: "The Quiet Builder",
    line: "Private reps. Public proof, later.",
    emoji: "🧱",
  },
  {
    id: "sprinter",
    name: "The All-In Sprinter",
    line: "One bold swing, taken at full speed.",
    emoji: "⚡",
  },
  {
    id: "architect",
    name: "The Steady Architect",
    line: "Weekly numbers. Clean structure. No drama.",
    emoji: "📐",
  },
  {
    id: "captain",
    name: "The Morning Captain",
    line: "The day is won before most people open their phones.",
    emoji: "🌅",
  },
  {
    id: "night-shipper",
    name: "The Night Shipper",
    line: "When the house goes quiet, the real work starts.",
    emoji: "🌃",
  },
  {
    id: "hunter",
    name: "The Milestone Hunter",
    line: "You ignore the noise and collect the peaks.",
    emoji: "🏔️",
  },
  {
    id: "open-road",
    name: "The Open Road",
    line: "Flexible plans, sharp instincts, room for the plot twist.",
    emoji: "🛤️",
  },
];

export const THEMES: CardTheme[] = [
  {
    id: "ink-saffron",
    name: "Ink & Saffron",
    bg: "#1c1612",
    bgAlt: "#2a211b",
    ink: "#f6efe4",
    muted: "#cbbba6",
    accent: "#e08a3c",
    line: "#c4a15a",
    chip: "#3a2d24",
    chipInk: "#f6efe4",
  },
  {
    id: "cream-press",
    name: "Cream Press",
    bg: "#f4eadb",
    bgAlt: "#e7d8c2",
    ink: "#1c1612",
    muted: "#6b5a4a",
    accent: "#b83b2a",
    line: "#1c1612",
    chip: "#efe3d1",
    chipInk: "#1c1612",
  },
  {
    id: "forest-ledger",
    name: "Forest Ledger",
    bg: "#163328",
    bgAlt: "#1f4636",
    ink: "#eef6ef",
    muted: "#b7cfc0",
    accent: "#d4b15a",
    line: "#d4b15a",
    chip: "#214536",
    chipInk: "#eef6ef",
  },
  {
    id: "vermillion-night",
    name: "Vermillion Night",
    bg: "#2a1210",
    bgAlt: "#3d1b17",
    ink: "#fdeee8",
    muted: "#e0b8ae",
    accent: "#ff6a4a",
    line: "#ff6a4a",
    chip: "#431e1a",
    chipInk: "#fdeee8",
  },
];

export const DATE_CHIPS: { label: string; date: string }[] = [
  { label: "Jan 25", date: "2027-01-25" },
  { label: "Feb 14", date: "2027-02-14" },
  { label: "Mar 15", date: "2027-03-15" },
  { label: "Apr 1", date: "2027-04-01" },
  { label: "May 10", date: "2027-05-10" },
  { label: "Jun 21", date: "2027-06-21" },
  { label: "Q1", date: "2027-03-31" },
  { label: "Q2", date: "2027-06-30" },
  { label: "Q3", date: "2027-09-30" },
  { label: "Year-end", date: "2027-12-31" },
];

export const STEP_ORDER: Exclude<import("./types").Step, "start" | "card">[] = [
  "vibe",
  "energy",
  "focus",
  "tradeoffs",
  "anchors",
];
