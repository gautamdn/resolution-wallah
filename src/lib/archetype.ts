import { ARCHETYPES, TRADEOFFS } from "../data";
import type { Archetype, JourneyState, TradeoffSide } from "../types";

interface Traits {
  dated: number;
  flexible: number;
  bold: number;
  steady: number;
  openPublic: number;
  quiet: number;
  morning: number;
  night: number;
  focused: number;
  open: number;
  tracker: number;
  milestone: number;
}

function emptyTraits(): Traits {
  return {
    dated: 0,
    flexible: 0,
    bold: 0,
    steady: 0,
    openPublic: 0,
    quiet: 0,
    morning: 0,
    night: 0,
    focused: 0,
    open: 0,
    tracker: 0,
    milestone: 0,
  };
}

function applyChoice(traits: Traits, id: string, side: TradeoffSide): void {
  const left = side === "left";
  switch (id) {
    case "race-date":
      if (left) traits.dated += 2;
      else traits.flexible += 2;
      break;
    case "bold-bet":
      if (left) traits.bold += 2;
      else traits.steady += 2;
      break;
    case "deadline":
      if (left) traits.openPublic += 2;
      else traits.quiet += 2;
      break;
    case "clock":
      if (left) traits.morning += 2;
      else traits.night += 2;
      break;
    case "focus-cut":
      if (left) traits.focused += 2;
      else traits.open += 2;
      break;
    case "scoreboard":
      if (left) traits.tracker += 2;
      else traits.milestone += 2;
      break;
    default:
      break;
  }
}

export function computeArchetype(state: JourneyState): Archetype {
  const traits = emptyTraits();
  for (const tradeoff of TRADEOFFS) {
    const side = state.tradeoffChoices[tradeoff.id];
    if (side) applyChoice(traits, tradeoff.id, side);
  }

  if (state.focusAreaIds.includes("fitness")) traits.dated += 1;
  if (state.focusAreaIds.includes("build")) traits.bold += 1;
  if (state.focusAreaIds.includes("health")) traits.morning += 1;
  if (state.focusAreaIds.includes("craft")) traits.quiet += 1;
  if (state.vibeId === "climb" || state.vibeId === "gas") traits.bold += 1;
  if (state.vibeId === "rebuild" || state.vibeId === "orbit") traits.steady += 1;
  if (state.vibeId === "sparks" || state.vibeId === "twist") traits.open += 1;

  const scores: Record<string, number> = {
    finisher: traits.dated * 2 + traits.focused + traits.openPublic + traits.milestone,
    "quiet-builder": traits.quiet * 2 + traits.steady + traits.flexible + traits.bold * 0.25,
    sprinter: traits.bold * 2 + traits.night + traits.openPublic + traits.dated * 0.5,
    architect: traits.tracker * 2 + traits.steady + traits.morning + traits.focused,
    captain: traits.morning * 2 + traits.focused + traits.tracker,
    "night-shipper": traits.night * 2 + traits.bold + traits.openPublic,
    hunter: traits.milestone * 2 + traits.dated + traits.focused,
    "open-road": traits.open * 2 + traits.flexible + traits.quiet * 0.5,
  };

  let best = ARCHETYPES[0];
  let bestScore = -Infinity;
  for (const archetype of ARCHETYPES) {
    const score = scores[archetype.id] ?? 0;
    if (score > bestScore) {
      best = archetype;
      bestScore = score;
    }
  }
  return best;
}

export function prioritizePresets<T extends { focusId: string; id: string }>(
  presets: T[],
  state: JourneyState,
): T[] {
  const chosen = new Set(state.focusAreaIds);
  const dated = state.tradeoffChoices["race-date"] === "left";
  const bold = state.tradeoffChoices["bold-bet"] === "left";
  const mornings = state.tradeoffChoices["clock"] === "left";

  const rank = (preset: T): number => {
    let score = chosen.has(preset.focusId) ? 10 : 0;
    if (dated && (preset.id === "hyrox" || preset.id === "half" || preset.id === "5k-pr")) {
      score += 3;
    }
    if (bold && (preset.id === "launch-app" || preset.id === "side-income" || preset.id === "role")) {
      score += 3;
    }
    if (mornings && (preset.id === "no-scroll" || preset.id === "lights-out")) {
      score += 2;
    }
    return score;
  };

  return [...presets].sort((a, b) => rank(b) - rank(a));
}
