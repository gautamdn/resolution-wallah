import { useMemo, useState } from "react";
import { ANCHOR_PRESETS, DATE_CHIPS } from "../data";
import { prioritizePresets } from "../lib/archetype";
import { formatLongDate } from "../lib/dates";
import type { JourneyState, LockedAnchor } from "../types";

interface AnchorBuilderProps {
  state: JourneyState;
  onChange: (anchors: LockedAnchor[]) => void;
  onLock: () => void;
}

function newId(): string {
  return `a_${Math.random().toString(36).slice(2, 9)}`;
}

export function AnchorBuilder({ state, onChange, onLock }: AnchorBuilderProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [customTitle, setCustomTitle] = useState("");
  const [customDate, setCustomDate] = useState("2027-03-15");
  const [showCustom, setShowCustom] = useState(false);

  const presets = useMemo(
    () => prioritizePresets(ANCHOR_PRESETS, state).filter((preset) =>
      state.focusAreaIds.includes(preset.focusId),
    ),
    [state],
  );

  const usedPresetIds = new Set(state.anchors.map((anchor) => anchor.presetId).filter(Boolean));
  const slotsLeft = 3 - state.anchors.length;
  const editing = state.anchors.find((anchor) => anchor.id === editingId) ?? null;

  function addPreset(presetId: string) {
    if (slotsLeft <= 0) return;
    const preset = ANCHOR_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    const next: LockedAnchor = {
      id: newId(),
      title: preset.title,
      emoji: preset.emoji,
      date: preset.defaultDate,
      presetId: preset.id,
    };
    onChange([...state.anchors, next]);
    setEditingId(next.id);
  }

  function updateAnchor(id: string, patch: Partial<LockedAnchor>) {
    onChange(state.anchors.map((anchor) => (anchor.id === id ? { ...anchor, ...patch } : anchor)));
  }

  function removeAnchor(id: string) {
    onChange(state.anchors.filter((anchor) => anchor.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function addCustom() {
    const title = customTitle.trim();
    if (!title || slotsLeft <= 0) return;
    const next: LockedAnchor = {
      id: newId(),
      title,
      emoji: "📌",
      date: customDate,
    };
    onChange([...state.anchors, next]);
    setCustomTitle("");
    setShowCustom(false);
    setEditingId(next.id);
  }

  return (
    <div className="fade-up flex min-h-0 flex-1 flex-col">
      <p className="kicker">Dated anchors</p>
      <h2 className="display mt-2 text-[32px]">Replace the vague with a date.</h2>
      <p className="mt-2 text-[15px] text-[#5b4a3c]">
        Lock 1–3 concrete anchors. {state.anchors.length}/3 locked.
      </p>

      <div className="mt-4 min-h-0 flex-1 overflow-auto pb-4">
        <div className="mb-4 flex gap-2">
          {[0, 1, 2].map((slot) => (
            <div
              key={slot}
              className="h-2 flex-1 rounded-full"
              style={{
                background: slot < state.anchors.length ? "#1c1612" : "rgba(28,22,18,0.12)",
              }}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2">
          {state.anchors.map((anchor, index) => (
            <button
              key={anchor.id}
              type="button"
              className="choice"
              data-on={editingId === anchor.id}
              onClick={() => setEditingId(anchor.id)}
            >
              <span className="font-mono text-[11px] text-[#8a7460]">0{index + 1}</span>
              <span className="mt-1 block font-display text-[20px] leading-tight">
                {anchor.emoji} {anchor.title}
              </span>
              <span className="mt-1 block font-mono text-[12px] text-[#6b5a4a]">
                {formatLongDate(anchor.date)}
              </span>
            </button>
          ))}
        </div>

        {editing ? (
          <div className="mt-4 rounded-[22px] border border-[rgba(28,22,18,0.12)] bg-[#fffaf2] p-4">
            <label className="kicker" htmlFor="anchor-title">
              Title
            </label>
            <input
              id="anchor-title"
              className="mt-2 w-full rounded-xl border border-[rgba(28,22,18,0.12)] bg-white px-3 py-3"
              value={editing.title}
              onChange={(event) => updateAnchor(editing.id, { title: event.target.value })}
            />
            <p className="kicker mt-4">Target date</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DATE_CHIPS.map((chip) => (
                <button
                  key={chip.date + chip.label}
                  type="button"
                  className="chip"
                  data-on={editing.date === chip.date}
                  onClick={() => updateAnchor(editing.id, { date: chip.date })}
                >
                  {chip.label}
                </button>
              ))}
            </div>
            <input
              type="date"
              className="mt-3 w-full rounded-xl border border-[rgba(28,22,18,0.12)] bg-white px-3 py-3"
              min="2027-01-01"
              max="2027-12-31"
              value={editing.date}
              onChange={(event) => updateAnchor(editing.id, { date: event.target.value })}
            />
            <button
              type="button"
              className="btn btn-ghost mt-3 w-full"
              onClick={() => removeAnchor(editing.id)}
            >
              Remove this anchor
            </button>
          </div>
        ) : null}

        {slotsLeft > 0 ? (
          <>
            <p className="kicker mt-6">Tap to add</p>
            <div className="mt-2 flex flex-col gap-2">
              {presets
                .filter((preset) => !usedPresetIds.has(preset.id))
                .map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="choice"
                    onClick={() => addPreset(preset.id)}
                  >
                    <span className="font-display text-[20px] leading-tight">
                      {preset.emoji} {preset.title}
                    </span>
                    <span className="mt-1 block font-mono text-[12px] text-[#6b5a4a]">
                      Suggested · {formatLongDate(preset.defaultDate)}
                    </span>
                  </button>
                ))}
            </div>

            {showCustom ? (
              <div className="mt-3 rounded-[22px] border border-[rgba(28,22,18,0.12)] bg-[#fffaf2] p-4">
                <input
                  className="w-full rounded-xl border border-[rgba(28,22,18,0.12)] bg-white px-3 py-3"
                  placeholder="Your dated anchor"
                  value={customTitle}
                  onChange={(event) => setCustomTitle(event.target.value)}
                />
                <input
                  type="date"
                  className="mt-2 w-full rounded-xl border border-[rgba(28,22,18,0.12)] bg-white px-3 py-3"
                  min="2027-01-01"
                  max="2027-12-31"
                  value={customDate}
                  onChange={(event) => setCustomDate(event.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-primary mt-3 w-full"
                  disabled={!customTitle.trim()}
                  onClick={addCustom}
                >
                  Add custom anchor
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-ghost mt-3 w-full"
                onClick={() => setShowCustom(true)}
              >
                Add a custom dated anchor
              </button>
            )}
          </>
        ) : (
          <p className="mt-5 text-[14px] text-[#5b4a3c]">
            Three anchors is the cap. Edit or remove one to swap.
          </p>
        )}
      </div>

      <button
        type="button"
        className="btn btn-saffron mt-3 shrink-0"
        disabled={state.anchors.length < 1}
        onClick={onLock}
      >
        Lock in my 2027
      </button>
    </div>
  );
}
