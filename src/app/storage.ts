import { initialProgress, type ProgressState } from "./progress";

const STORAGE_KEY = "b5-puzzle-progress-v1";

export function loadProgress(storage: Storage = window.localStorage): ProgressState {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return initialProgress;

  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...initialProgress, ...parsed };
  } catch {
    return initialProgress;
  }
}

export function saveProgress(progress: ProgressState, storage: Storage = window.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function clearProgress(storage: Storage = window.localStorage) {
  storage.removeItem(STORAGE_KEY);
}
