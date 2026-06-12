import { ClockTraceGesture } from "./ClockTraceGesture";

type SiteHeaderProps = {
  mode: "morning" | "night";
  canTraceClock: boolean;
  onClockAdvance: () => void;
  onClockRewind: () => void;
  onClockTraceChange: (trace: { active: boolean; progress: number; targetMode: "morning" | "night" }) => void;
  onSecretReset: () => void;
};

export function SiteHeader({
  mode,
  canTraceClock,
  onClockAdvance,
  onClockRewind,
  onClockTraceChange,
  onSecretReset
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <span className="header-spacer" aria-hidden="true" />
      <ClockTraceGesture
        mode={mode}
        disabled={!canTraceClock}
        onAdvance={onClockAdvance}
        onRewind={onClockRewind}
        onTraceChange={onClockTraceChange}
        onSecretReset={onSecretReset}
      />
    </header>
  );
}
