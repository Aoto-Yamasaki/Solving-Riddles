import { useRef, useState, type PointerEvent } from "react";
import { getClockwiseAngleDelta, radiansToDegrees } from "../utils/pointerAngle";
import { ClockIcon } from "./ClockIcon";

type GestureConfig = {
  successDegrees: number;
  maxDistanceRatio: number;
};

const gestureConfig: GestureConfig = {
  successDegrees: 360,
  maxDistanceRatio: 0.8
};

type ClockTraceGestureProps = {
  mode: "morning" | "night";
  disabled: boolean;
  onAdvance: () => void;
  onRewind: () => void;
  onTraceChange: (trace: { active: boolean; progress: number; targetMode: "morning" | "night" }) => void;
  onSecretReset: () => void;
};

export function ClockTraceGesture({ mode, disabled, onAdvance, onRewind, onTraceChange, onSecretReset }: ClockTraceGestureProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const trace = useRef({ active: false, lastAngle: 0, amount: 0, moved: false });
  const secretTap = useRef({ count: 0, startedAt: 0 });
  const [active, setActive] = useState(false);
  const [clockTraceProgress, setClockTraceProgress] = useState(0);

  const getCenter = (element: HTMLButtonElement) => {
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  };

  const getAngle = (event: PointerEvent<HTMLButtonElement>) => {
    const center = getCenter(event.currentTarget);
    return Math.atan2(event.clientY - center.y, event.clientX - center.x);
  };

  const insideGestureArea = (event: PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const radius = rect.width / 2;
    const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);
    return distance <= radius * (1 + gestureConfig.maxDistanceRatio);
  };

  const finishTrace = () => {
    trace.current.active = false;
    setActive(false);
    setClockTraceProgress(0);
    onTraceChange({ active: false, progress: 0, targetMode: mode === "morning" ? "night" : "morning" });
  };

  const recordSecretTap = () => {
    const now = Date.now();
    if (now - secretTap.current.startedAt > 4000) {
      secretTap.current = { count: 0, startedAt: now };
    }

    secretTap.current.count += 1;
    if (secretTap.current.count >= 7) {
      secretTap.current = { count: 0, startedAt: 0 };
      onSecretReset();
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      className="clock-button"
      aria-label={mode === "morning" ? "時計アイコン、時計回りで夜にする" : "時計アイコン、反時計回りで朝に戻す"}
      disabled={disabled}
      onPointerDown={(event) => {
        if (disabled) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        trace.current = { active: true, lastAngle: getAngle(event), amount: 0, moved: false };
        setActive(true);
        setClockTraceProgress(0);
        onTraceChange({ active: true, progress: 0, targetMode: mode === "morning" ? "night" : "morning" });
      }}
      onPointerMove={(event) => {
        if (!trace.current.active || disabled) return;
        if (!insideGestureArea(event)) {
          finishTrace();
          return;
        }
        const nextAngle = getAngle(event);
        const delta = getClockwiseAngleDelta(trace.current.lastAngle, nextAngle);
        trace.current.lastAngle = nextAngle;

        const degrees = radiansToDegrees(delta);
        if (Math.abs(degrees) > 4) trace.current.moved = true;

        const directionalDegrees = mode === "morning" ? degrees : -degrees;
        trace.current.amount = Math.max(0, Math.min(gestureConfig.successDegrees, trace.current.amount + directionalDegrees));

        const progress = trace.current.amount / gestureConfig.successDegrees;
        setClockTraceProgress(mode === "morning" ? progress : -progress);
        onTraceChange({ active: true, progress, targetMode: mode === "morning" ? "night" : "morning" });

        if (trace.current.amount >= gestureConfig.successDegrees) {
          finishTrace();
          if (mode === "morning") {
            onAdvance();
          } else {
            onRewind();
          }
        }
      }}
      onPointerUp={() => {
        if (!trace.current.moved) recordSecretTap();
        finishTrace();
      }}
      onPointerCancel={() => {
        finishTrace();
      }}
    >
      <ClockIcon mode={mode} active={active} traceProgress={clockTraceProgress} />
    </button>
  );
}
