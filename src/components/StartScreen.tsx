interface StartScreenProps {
  hasCard: boolean;
  hasProgress: boolean;
  onStart: () => void;
  onOpenCard: () => void;
  onResume: () => void;
  onFresh: () => void;
}

export function StartScreen({
  hasCard,
  hasProgress,
  onStart,
  onOpenCard,
  onResume,
  onFresh,
}: StartScreenProps) {
  return (
    <div className="fade-up flex flex-1 flex-col">
      <p className="kicker">New Year · 2027</p>
      <div className="mt-8">
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c4a15a] bg-[#1c1612] font-display text-xl text-[#f3eadc]">
          RW
        </div>
        <h1 className="display text-[52px] text-ink">
          Resolution
          <br />
          Wallah
        </h1>
        <p className="mt-4 font-display text-[28px] italic leading-tight text-[#8a4b22]">
          Lock in your 2027
        </p>
        <p className="mt-5 max-w-[32ch] text-[17px] leading-relaxed text-[#5b4a3c]">
          Vague resolutions fade. Dated anchors stick. Two minutes, no signup,
          and a card worth sharing.
        </p>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-10">
        {hasCard ? (
          <>
            <button type="button" className="btn btn-primary" onClick={onOpenCard}>
              Open my 2027 card
            </button>
            <button type="button" className="btn btn-ghost" onClick={onFresh}>
              Start fresh
            </button>
          </>
        ) : hasProgress ? (
          <>
            <button type="button" className="btn btn-primary" onClick={onResume}>
              Resume my 2027
            </button>
            <button type="button" className="btn btn-ghost" onClick={onFresh}>
              Start fresh
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-primary" onClick={onStart}>
            Start your 2027
          </button>
        )}
        <p className="text-center font-mono text-[11px] tracking-wide text-[#8a7460]">
          Saved on this device · no account
        </p>
      </div>
    </div>
  );
}
