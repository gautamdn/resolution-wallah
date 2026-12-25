import { useMemo, useState } from "react";
import { FOCUS_AREAS, THEMES, VIBES } from "../data";
import { computeArchetype } from "../lib/archetype";
import { daysAwayLabel, formatLongDate } from "../lib/dates";
import { downloadBlob, renderJourneyCardPng } from "../lib/exportCard";
import { buildTextRecap, sharePayload } from "../lib/recap";
import type { JourneyState } from "../types";

interface JourneyCardProps {
  state: JourneyState;
  onName: (name: string) => void;
  onTheme: (id: string) => void;
  onEdit: () => void;
  onRestart: () => void;
}

export function JourneyCard({
  state,
  onName,
  onTheme,
  onEdit,
  onRestart,
}: JourneyCardProps) {
  const theme = THEMES.find((item) => item.id === state.themeId) ?? THEMES[0];
  const vibe = VIBES.find((item) => item.id === state.vibeId);
  const archetype = useMemo(() => computeArchetype(state), [state]);
  const [editingName, setEditingName] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  const focuses = state.focusAreaIds
    .map((id) => FOCUS_AREAS.find((area) => area.id === id))
    .filter((area): area is NonNullable<typeof area> => Boolean(area));

  async function savePng() {
    setSaving(true);
    setStatus("");
    try {
      const blob = await renderJourneyCardPng(state);
      downloadBlob(blob, "resolution-wallah-2027.png");
      setStatus("Card saved");
    } catch {
      setStatus("Could not save the card");
    } finally {
      setSaving(false);
    }
  }

  async function copyRecap() {
    const text = buildTextRecap(state, window.location.origin);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  async function shareCard() {
    const payload = sharePayload(state, window.location.origin);
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyRecap();
    setStatus("Share text copied");
  }

  return (
    <div className="fade-up flex min-h-0 flex-1 flex-col">
      <p className="kicker">Your 2027 card</p>
      <h2 className="display mt-1 text-[26px]">This is the year, dated.</h2>

      <div className="mt-3 flex shrink-0 flex-wrap gap-2">
        {THEMES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="chip"
            data-on={state.themeId === item.id}
            onClick={() => onTheme(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-3 min-h-0 flex-1 overflow-auto pb-3">
        <article
          className="rounded-[28px] p-4 shadow-[0_18px_40px_rgba(28,22,18,0.16)]"
          style={{
            background: theme.bg,
            color: theme.ink,
            border: `1.5px solid ${theme.line}`,
          }}
        >
          <p
            className="font-mono text-[11px] tracking-[0.16em]"
            style={{ color: theme.accent }}
          >
            RESOLUTION WALLAH · 2027
          </p>

          {editingName ? (
            <input
              autoFocus
              className="mt-3 w-full rounded-xl border px-3 py-2"
              style={{
                background: theme.bgAlt,
                color: theme.ink,
                borderColor: theme.line,
              }}
              placeholder="Your name"
              value={state.displayName}
              onChange={(event) => onName(event.target.value)}
              onBlur={() => setEditingName(false)}
              onKeyDown={(event) => {
                if (event.key === "Enter") setEditingName(false);
              }}
            />
          ) : (
            <button
              type="button"
              className="mt-3 text-left"
              onClick={() => setEditingName(true)}
            >
              <h3 className="display text-[28px] leading-none">
                {state.displayName.trim()
                  ? `${state.displayName.trim()}'s Journey`
                  : "My 2027 Journey"}
              </h3>
              <span className="mt-1 block text-[12px]" style={{ color: theme.muted }}>
                Tap to add a name
              </span>
            </button>
          )}

          <div className="mt-4">
            <p className="font-mono text-[11px] tracking-[0.16em]" style={{ color: theme.muted }}>
              THE ARC
            </p>
            <p className="mt-1 font-display text-[20px]">{vibe?.title ?? "2026"}</p>
            <p className="text-[18px]" style={{ color: theme.accent }}>
              ↓
            </p>
            <p className="font-display text-[22px] leading-tight">
              {archetype.emoji} {archetype.name}
            </p>
            <p className="mt-1 text-[14px]" style={{ color: theme.muted }}>
              {archetype.line}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {focuses.map((area) => (
              <span
                key={area.id}
                className="rounded-full px-3 py-1 text-[13px]"
                style={{ background: theme.chip, color: theme.chipInk }}
              >
                {area.emoji} {area.short}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2">
            {state.anchors.map((anchor, index) => (
              <div
                key={anchor.id}
                className="rounded-2xl px-3 py-2.5"
                style={{ background: theme.bgAlt }}
              >
                <p className="font-mono text-[11px]" style={{ color: theme.accent }}>
                  0{index + 1}
                </p>
                <p className="mt-1 text-[16px] font-medium">
                  {anchor.emoji} {anchor.title}
                </p>
                <p className="mt-1 font-mono text-[12px]" style={{ color: theme.muted }}>
                  {formatLongDate(anchor.date)} · {daysAwayLabel(anchor.date)}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="mt-3 grid shrink-0 grid-cols-1 gap-2">
        <button type="button" className="btn btn-primary" onClick={savePng} disabled={saving}>
          {saving ? "Saving card…" : "Save Card (PNG)"}
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-ghost whitespace-nowrap !px-2 text-[13px]" onClick={copyRecap}>
            {copied ? "Copied!" : "Copy Text Recap"}
          </button>
          <button
            type="button"
            className="btn btn-ghost whitespace-nowrap !px-2 text-[13px]"
            onClick={shareCard}
            aria-label="Share or challenge a friend"
          >
            Share / Challenge
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-ghost" onClick={onEdit}>
            Edit anchors
          </button>
          <button type="button" className="btn btn-ghost" onClick={onRestart}>
            Restart
          </button>
        </div>
        {status ? (
          <p className="text-center font-mono text-[11px] text-[#8a7460]">{status}</p>
        ) : null}
      </div>
    </div>
  );
}
