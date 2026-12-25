import { VIBES } from "../data";

interface VibePickerProps {
  value: string | null;
  onChange: (id: string) => void;
  onContinue: () => void;
}

export function VibePicker({ value, onChange, onContinue }: VibePickerProps) {
  return (
    <div className="fade-up flex min-h-0 flex-1 flex-col">
      <p className="kicker">2026 check-in</p>
      <h2 className="display mt-2 text-[34px]">How did 2026 actually feel?</h2>
      <p className="mt-2 text-[15px] text-[#5b4a3c]">Pick the one vibe that fits.</p>

      <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-2.5 overflow-auto pb-3">
        {VIBES.map((vibe) => (
          <button
            key={vibe.id}
            type="button"
            className="choice min-h-[132px]"
            data-on={value === vibe.id}
            onClick={() => onChange(vibe.id)}
          >
            <span className="font-display text-2xl text-[#b86a2c]">{vibe.mark}</span>
            <span className="mt-2 block font-display text-[20px] leading-tight">
              {vibe.title}
            </span>
            <span className="mt-1 block text-[12px] leading-snug text-[#6b5a4a]">
              {vibe.blurb}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-primary mt-3"
        disabled={!value}
        onClick={onContinue}
      >
        Continue
      </button>
    </div>
  );
}
