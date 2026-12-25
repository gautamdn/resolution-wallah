import { STORAGE_KEY, THEMES } from "../data";
import type { JourneyState, Step } from "../types";

export function emptyJourney(): JourneyState {
  return {
    version: 1,
    step: "start",
    displayName: "",
    vibeId: null,
    energyGivers: [],
    energyDrainers: [],
    focusAreaIds: [],
    tradeoffChoices: {},
    tradeoffIndex: 0,
    anchors: [],
    themeId: THEMES[0].id,
    locked: false,
  };
}

function isStep(value: unknown): value is Step {
  return (
    value === "start" ||
    value === "vibe" ||
    value === "energy" ||
    value === "focus" ||
    value === "tradeoffs" ||
    value === "anchors" ||
    value === "card"
  );
}

export function loadJourney(): JourneyState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<JourneyState>;
    if (parsed.version !== 1) return null;
    const base = emptyJourney();
    return {
      ...base,
      ...parsed,
      version: 1,
      step: isStep(parsed.step) ? parsed.step : "start",
      energyGivers: Array.isArray(parsed.energyGivers) ? parsed.energyGivers : [],
      energyDrainers: Array.isArray(parsed.energyDrainers) ? parsed.energyDrainers : [],
      focusAreaIds: Array.isArray(parsed.focusAreaIds) ? parsed.focusAreaIds : [],
      tradeoffChoices:
        parsed.tradeoffChoices && typeof parsed.tradeoffChoices === "object"
          ? parsed.tradeoffChoices
          : {},
      anchors: Array.isArray(parsed.anchors) ? parsed.anchors : [],
      displayName: typeof parsed.displayName === "string" ? parsed.displayName : "",
      locked: Boolean(parsed.locked),
    };
  } catch {
    return null;
  }
}

export function saveJourney(state: JourneyState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearJourney(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasSavedCard(state: JourneyState | null): boolean {
  return Boolean(state?.locked && state.anchors.length > 0);
}

export function hasInProgress(state: JourneyState | null): boolean {
  if (!state) return false;
  if (state.locked) return false;
  return (
    state.step !== "start" ||
    Boolean(state.vibeId) ||
    state.focusAreaIds.length > 0 ||
    state.anchors.length > 0
  );
}
