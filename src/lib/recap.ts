import { FOCUS_AREAS, VIBES } from "../data";
import { computeArchetype } from "./archetype";
import { daysAwayLabel, formatLongDate } from "./dates";
import type { JourneyState } from "../types";

export function vibeTitle(id: string | null): string {
  return VIBES.find((vibe) => vibe.id === id)?.title ?? "2026";
}

export function focusLabels(ids: string[]): string[] {
  return ids
    .map((id) => FOCUS_AREAS.find((area) => area.id === id))
    .filter((area): area is NonNullable<typeof area> => Boolean(area))
    .map((area) => `${area.emoji} ${area.short}`);
}

export function buildTextRecap(state: JourneyState, url?: string): string {
  const archetype = computeArchetype(state);
  const name = state.displayName.trim();
  const header = name ? `🔒 ${name}'s 2027 — Resolution Wallah` : "🔒 My 2027 — Resolution Wallah";
  const lines = [
    header,
    "",
    `2026: ${vibeTitle(state.vibeId)}`,
    `2027: ${archetype.emoji} ${archetype.name}`,
    "",
    `Focus: ${focusLabels(state.focusAreaIds).join(" · ") || "—"}`,
    "",
    "Anchors:",
    ...state.anchors.map(
      (anchor) =>
        `${anchor.emoji} ${anchor.title} — ${formatLongDate(anchor.date)} (${daysAwayLabel(anchor.date)})`,
    ),
  ];

  if (url) {
    lines.push("", `Lock in yours → ${url}`);
  }

  return lines.join("\n");
}

export function sharePayload(state: JourneyState, url: string) {
  return {
    title: "Resolution Wallah — my 2027",
    text: `${buildTextRecap(state)}\n\nYour turn. Lock in 2027.`,
    url,
  };
}
