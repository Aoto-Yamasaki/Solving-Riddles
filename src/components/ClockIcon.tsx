import type { CSSProperties } from "react";

type ClockIconProps = {
  mode: "morning" | "night";
  active?: boolean;
  traceProgress?: number;
};

export function ClockIcon({ mode, active = false, traceProgress = 0 }: ClockIconProps) {
  const effectiveTraceProgress = active ? traceProgress : 0;
  const hourTrace = `${effectiveTraceProgress * 505}deg`;
  const minuteTrace = `${effectiveTraceProgress * 900}deg`;

  return (
    <div
      className={`clock-face ${mode} ${active ? "is-active" : ""}`}
      style={{ "--hour-trace": hourTrace, "--minute-trace": minuteTrace } as CSSProperties}
      aria-hidden="true"
    >
      <span className="clock-mark top" />
      <span className="clock-mark right" />
      <span className="clock-mark bottom" />
      <span className="clock-mark left" />
      <span className="clock-hand hour" />
      <span className="clock-hand minute" />
      {mode === "night" ? <span className="clock-star">☆</span> : <span className="clock-sun">●</span>}
    </div>
  );
}
