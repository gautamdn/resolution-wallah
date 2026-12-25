import { useEffect, useRef, useState } from "react";
import { TRADEOFFS } from "../data";
import type { TradeoffSide } from "../types";

interface SwipeDeckProps {
  index: number;
  choices: Record<string, TradeoffSide>;
  onChoose: (id: string, side: TradeoffSide) => void;
}

const THRESHOLD = 88;

export function SwipeDeck({ index, choices, onChoose }: SwipeDeckProps) {
  const tradeoff = TRADEOFFS[index];
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<TradeoffSide | null>(null);
  const startX = useRef(0);
  const pointerId = useRef<number | null>(null);

  useEffect(() => {
    setDx(0);
    setDragging(false);
    setLeaving(null);
  }, [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!tradeoff || leaving) return;
      if (event.key === "ArrowLeft") commit("left");
      if (event.key === "ArrowRight") commit("right");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!tradeoff) return null;

  const rotate = dx / 18;
  const leftGlow = Math.min(1, Math.max(0, -dx / THRESHOLD));
  const rightGlow = Math.min(1, Math.max(0, dx / THRESHOLD));

  function commit(side: TradeoffSide) {
    if (!tradeoff || leaving) return;
    setLeaving(side);
    setDx(side === "left" ? -420 : 420);
    window.setTimeout(() => {
      onChoose(tradeoff.id, side);
    }, 220);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (leaving) return;
    pointerId.current = event.pointerId;
    startX.current = event.clientX;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging || pointerId.current !== event.pointerId) return;
    setDx(event.clientX - startX.current);
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerId.current !== event.pointerId) return;
    setDragging(false);
    pointerId.current = null;
    if (dx <= -THRESHOLD) commit("left");
    else if (dx >= THRESHOLD) commit("right");
    else setDx(0);
  }

  return (
    <div className="fade-up flex min-h-0 flex-1 flex-col">
      <p className="kicker">Quick trade-offs</p>
      <h2 className="display mt-2 text-[32px]">Swipe the year into focus.</h2>
      <p className="mt-2 text-[15px] text-[#5b4a3c]">
        Card {index + 1} of {TRADEOFFS.length}. Left or right — both are honest.
      </p>

      <div className="swipe-stage mt-4">
        <div
          className="swipe-card"
          style={{
            transform: `translateX(${dx}px) rotate(${rotate}deg)`,
            transition: dragging ? "none" : "transform 220ms cubic-bezier(.2,.8,.2,1)",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <span
            className="stamp left-5 text-[#b83b2a]"
            style={{ opacity: leftGlow, transform: "rotate(-12deg)" }}
          >
            Left
          </span>
          <span
            className="stamp right-5 text-[#1e4a38]"
            style={{ opacity: rightGlow, transform: "rotate(12deg)" }}
          >
            Right
          </span>

          <p className="kicker mt-8">{tradeoff.prompt}</p>
          <div className="mt-8 grid flex-1 grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#f3eadc] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8a7460]">
                Swipe left
              </p>
              <p className="mt-3 font-display text-[24px] leading-tight">{tradeoff.left}</p>
              <p className="mt-2 text-[13px] text-[#6b5a4a]">{tradeoff.leftHint}</p>
            </div>
            <div className="rounded-2xl bg-[#1c1612] p-4 text-[#f6efe4]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c4a15a]">
                Swipe right
              </p>
              <p className="mt-3 font-display text-[24px] leading-tight">{tradeoff.right}</p>
              <p className="mt-2 text-[13px] text-[#cbbba6]">{tradeoff.rightHint}</p>
            </div>
          </div>
          {choices[tradeoff.id] ? (
            <p className="mt-4 text-center text-[12px] text-[#8a7460]">
              Previously: {choices[tradeoff.id]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className="btn btn-ghost" onClick={() => commit("left")}>
          ← Left
        </button>
        <button type="button" className="btn btn-primary" onClick={() => commit("right")}>
          Right →
        </button>
      </div>
    </div>
  );
}
