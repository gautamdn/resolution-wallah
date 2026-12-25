export type Step =
  | "start"
  | "vibe"
  | "energy"
  | "focus"
  | "tradeoffs"
  | "anchors"
  | "card";

export type TradeoffSide = "left" | "right";

export interface VibeOption {
  id: string;
  title: string;
  blurb: string;
  mark: string;
}

export interface TagOption {
  id: string;
  label: string;
}

export interface FocusArea {
  id: string;
  label: string;
  short: string;
  emoji: string;
}

export interface Tradeoff {
  id: string;
  prompt: string;
  left: string;
  right: string;
  leftHint: string;
  rightHint: string;
}

export interface AnchorPreset {
  id: string;
  focusId: string;
  title: string;
  emoji: string;
  defaultDate: string;
}

export interface LockedAnchor {
  id: string;
  title: string;
  emoji: string;
  date: string;
  presetId?: string;
}

export interface CardTheme {
  id: string;
  name: string;
  bg: string;
  bgAlt: string;
  ink: string;
  muted: string;
  accent: string;
  line: string;
  chip: string;
  chipInk: string;
}

export interface Archetype {
  id: string;
  name: string;
  line: string;
  emoji: string;
}

export interface JourneyState {
  version: 1;
  step: Step;
  displayName: string;
  vibeId: string | null;
  energyGivers: string[];
  energyDrainers: string[];
  focusAreaIds: string[];
  tradeoffChoices: Record<string, TradeoffSide>;
  tradeoffIndex: number;
  anchors: LockedAnchor[];
  themeId: string;
  locked: boolean;
}
