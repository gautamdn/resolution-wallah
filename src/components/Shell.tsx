import type { ReactNode } from "react";
import { STEP_ORDER } from "../data";
import type { Step } from "../types";

interface ShellProps {
  step: Step;
  children: ReactNode;
  onBack?: () => void;
}

export function Shell({ step, children, onBack }: ShellProps) {
  const index = STEP_ORDER.indexOf(step as (typeof STEP_ORDER)[number]);
  const showProgress = index >= 0;

  return (
    <div className="studio">
      <div className="phone">
        <div className="grain" />
        <div className="screen">
          {showProgress ? (
            <header className="mb-4 flex items-center gap-3">
              {onBack ? (
                <button
                  type="button"
                  className="btn btn-ghost !min-h-10 !px-3 text-sm"
                  onClick={onBack}
                >
                  Back
                </button>
              ) : (
                <span className="w-[62px]" />
              )}
              <div className="progress flex-1" aria-hidden="true">
                {STEP_ORDER.map((item, i) => (
                  <span key={item} data-on={i <= index} />
                ))}
              </div>
              <span className="kicker w-[62px] text-right">
                {index + 1}/{STEP_ORDER.length}
              </span>
            </header>
          ) : null}
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </div>
      </div>
    </div>
  );
}
