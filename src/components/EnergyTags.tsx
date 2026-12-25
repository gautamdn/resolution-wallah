import { ENERGY_DRAINERS, ENERGY_GIVERS } from "../data";
import type { TagOption } from "../types";

interface EnergyTagsProps {
  givers: string[];
  drainers: string[];
  onToggleGiver: (id: string) => void;
  onToggleDrainer: (id: string) => void;
  onContinue: () => void;
}

function TagRow({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: TagOption[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <section>
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="font-display text-[22px]">{title}</h3>
        <span className="font-mono text-[11px] text-[#8a7460]">{selected.length}/3</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((tag) => (
          <button
            key={tag.id}
            type="button"
            className="chip"
            data-on={selected.includes(tag.id)}
            onClick={() => onToggle(tag.id)}
          >
            {tag.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export function EnergyTags({
  givers,
  drainers,
  onToggleGiver,
  onToggleDrainer,
  onContinue,
}: EnergyTagsProps) {
  return (
    <div className="fade-up flex min-h-0 flex-1 flex-col">
      <p className="kicker">2026 check-in</p>
      <h2 className="display mt-2 text-[34px]">What gave energy, and what took it?</h2>
      <p className="mt-2 text-[15px] text-[#5b4a3c]">Tap up to 3 in each list.</p>

      <div className="mt-6 flex min-h-0 flex-1 flex-col gap-7 overflow-auto pb-3">
        <TagRow
          title="Gave me energy"
          options={ENERGY_GIVERS}
          selected={givers}
          onToggle={onToggleGiver}
        />
        <TagRow
          title="Drained me"
          options={ENERGY_DRAINERS}
          selected={drainers}
          onToggle={onToggleDrainer}
        />
      </div>

      <button type="button" className="btn btn-primary mt-3" onClick={onContinue}>
        Continue
      </button>
    </div>
  );
}
