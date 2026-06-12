export type SiteMode = "morning" | "night";

export type ProgressState = {
  intro1Solved: boolean;
  intro2Solved: boolean;
  intro3Solved: boolean;
  transitionInstructionShown: boolean;
  highZoneUnlocked: boolean;
  siteMode: SiteMode;
  brailleSolved: boolean;
  keyboardSolved: boolean;
  mapReuseUnlocked: boolean;
  tigerTapCount: number;
  finalUnlocked: boolean;
  finalSolved: boolean;
};

export const initialProgress: ProgressState = {
  intro1Solved: false,
  intro2Solved: false,
  intro3Solved: false,
  transitionInstructionShown: false,
  highZoneUnlocked: false,
  siteMode: "morning",
  brailleSolved: false,
  keyboardSolved: false,
  mapReuseUnlocked: false,
  tigerTapCount: 0,
  finalUnlocked: false,
  finalSolved: false
};

export function recordTigerTap(progress: ProgressState): ProgressState {
  if (!progress.mapReuseUnlocked || progress.finalUnlocked) return progress;
  const tigerTapCount = Math.min(5, progress.tigerTapCount + 1);
  return { ...progress, tigerTapCount, finalUnlocked: tigerTapCount >= 5 };
}
