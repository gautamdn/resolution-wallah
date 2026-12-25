import { useEffect, useMemo, useState } from "react";
import { TRADEOFFS } from "./data";
import { AnchorBuilder } from "./components/AnchorBuilder";
import { EnergyTags } from "./components/EnergyTags";
import { FocusPicker } from "./components/FocusPicker";
import { JourneyCard } from "./components/JourneyCard";
import { Shell } from "./components/Shell";
import { StartScreen } from "./components/StartScreen";
import { SwipeDeck } from "./components/SwipeDeck";
import { VibePicker } from "./components/VibePicker";
import {
  clearJourney,
  emptyJourney,
  hasInProgress,
  hasSavedCard,
  loadJourney,
  saveJourney,
} from "./lib/storage";
import type { JourneyState, Step, TradeoffSide } from "./types";

function toggleLimited(list: string[], id: string, max: number): string[] {
  if (list.includes(id)) return list.filter((item) => item !== id);
  if (list.length >= max) return list;
  return [...list, id];
}

function previousStep(step: Step): Step {
  switch (step) {
    case "vibe":
      return "start";
    case "energy":
      return "vibe";
    case "focus":
      return "energy";
    case "tradeoffs":
      return "focus";
    case "anchors":
      return "tradeoffs";
    case "card":
      return "anchors";
    default:
      return "start";
  }
}

export default function App() {
  const saved = useMemo(() => loadJourney(), []);
  const [state, setState] = useState<JourneyState>(saved ?? emptyJourney());
  const [gate, setGate] = useState(() =>
    Boolean(saved && (saved.locked || saved.step !== "start" || saved.vibeId)),
  );
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    setBooted(true);
  }, []);

  useEffect(() => {
    if (!booted) return;
    saveJourney(state);
  }, [booted, state]);

  const showStart = gate || state.step === "start";
  const cardReady = hasSavedCard(state);

  function patch(partial: Partial<JourneyState>) {
    setState((current) => ({ ...current, ...partial }));
  }

  function go(step: Step) {
    patch({ step });
  }

  function startFresh() {
    clearJourney();
    setGate(false);
    setState({ ...emptyJourney(), step: "vibe" });
  }

  function handleBack() {
    if (state.step === "tradeoffs" && state.tradeoffIndex > 0) {
      patch({ tradeoffIndex: state.tradeoffIndex - 1 });
      return;
    }
    go(previousStep(state.step));
  }

  function chooseTradeoff(id: string, side: TradeoffSide) {
    const nextChoices = { ...state.tradeoffChoices, [id]: side };
    const nextIndex = state.tradeoffIndex + 1;
    if (nextIndex >= TRADEOFFS.length) {
      setState((current) => ({
        ...current,
        tradeoffChoices: nextChoices,
        tradeoffIndex: TRADEOFFS.length - 1,
        step: "anchors",
      }));
      return;
    }
    setState((current) => ({
      ...current,
      tradeoffChoices: nextChoices,
      tradeoffIndex: nextIndex,
    }));
  }

  return (
    <Shell
      step={showStart ? "start" : state.step}
      onBack={showStart ? undefined : handleBack}
    >
      {showStart ? (
        <StartScreen
          hasCard={cardReady}
          hasProgress={hasInProgress(state)}
          onStart={() => {
            setGate(false);
            go("vibe");
          }}
          onOpenCard={() => {
            setGate(false);
            go("card");
          }}
          onResume={() => {
            setGate(false);
            go(resumeStep(state));
          }}
          onFresh={startFresh}
        />
      ) : null}

      {!showStart && state.step === "vibe" ? (
        <VibePicker
          value={state.vibeId}
          onChange={(vibeId) => patch({ vibeId })}
          onContinue={() => go("energy")}
        />
      ) : null}

      {!showStart && state.step === "energy" ? (
        <EnergyTags
          givers={state.energyGivers}
          drainers={state.energyDrainers}
          onToggleGiver={(id) =>
            patch({ energyGivers: toggleLimited(state.energyGivers, id, 3) })
          }
          onToggleDrainer={(id) =>
            patch({ energyDrainers: toggleLimited(state.energyDrainers, id, 3) })
          }
          onContinue={() => go("focus")}
        />
      ) : null}

      {!showStart && state.step === "focus" ? (
        <FocusPicker
          selected={state.focusAreaIds}
          onToggle={(id) =>
            patch({ focusAreaIds: toggleLimited(state.focusAreaIds, id, 3) })
          }
          onContinue={() => go("tradeoffs")}
        />
      ) : null}

      {!showStart && state.step === "tradeoffs" ? (
        <SwipeDeck
          index={state.tradeoffIndex}
          choices={state.tradeoffChoices}
          onChoose={chooseTradeoff}
        />
      ) : null}

      {!showStart && state.step === "anchors" ? (
        <AnchorBuilder
          state={state}
          onChange={(anchors) => patch({ anchors })}
          onLock={() => patch({ locked: true, step: "card" })}
        />
      ) : null}

      {!showStart && state.step === "card" ? (
        <JourneyCard
          state={state}
          onName={(displayName) => patch({ displayName })}
          onTheme={(themeId) => patch({ themeId })}
          onEdit={() => patch({ step: "anchors", locked: true })}
          onRestart={startFresh}
        />
      ) : null}
    </Shell>
  );
}

function resumeStep(state: JourneyState): Step {
  if (state.locked && state.anchors.length > 0) return "card";
  if (state.anchors.length > 0 || Object.keys(state.tradeoffChoices).length === TRADEOFFS.length) {
    return "anchors";
  }
  if (state.focusAreaIds.length >= 2) return "tradeoffs";
  if (state.vibeId) return state.energyGivers.length || state.energyDrainers.length ? "focus" : "energy";
  return "vibe";
}
