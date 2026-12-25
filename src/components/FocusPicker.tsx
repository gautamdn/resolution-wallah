import { FOCUS_AREAS } from "../data";

interface FocusPickerProps {
  selected: string[];
  onToggle: (id: string) => void;
  onContinue: () => void;
}

export function FocusPicker({ selected, onToggle, onContinue }: FocusPickerProps) {
  const ready = selected.length >= 2 && selected.length <= 3;

  return (
    <div className="fade-up flex min-h-0 flex-1 flex-col">
      <p className="kicker">2027 focus</p>
      <h2 className="display mt-2 text-[34px]">Where should 2027 actually go?</h2>
      <p className="mt-2 text-[15px] text-[#5b4a3c]">
        Pick 2 or 3. {selected.length}/3 locked.
      </p>

      <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-2.5 overflow-auto pb-3">
        {FOCUS_AREAS.map((area) => (
          <button
            key={area.id}
            type="button"
            className="choice min-h-[92px]"
            data-on={selected.includes(area.id)}
            onClick={() => onToggle(area.id)}
          >
            <span className="text-2xl">{area.emoji}</span>
            <span className="mt-2 block font-display text-[18px] leading-tight">
              {area.label}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-primary mt-3"
        disabled={!ready}
        onClick={onContinue}
      >
        Continue
      </button>
    </div>
  );
}
