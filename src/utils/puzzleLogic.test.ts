import { describe, expect, it } from "vitest";
import { normalizeAnswer, matchesAnswer } from "./normalizeAnswer";
import { movePoint, rotateDirection } from "./compass";
import { sortZodiacIndexes, deriveZodiacWestMessage } from "./zodiac";
import { mapConfig } from "../config/mapConfig";
import { answers } from "../config/answers";
import { initialProgress, recordTigerTap } from "../app/progress";
import { clearProgress, loadProgress, saveProgress } from "../app/storage";

describe("normalizeAnswer", () => {
  it("absorbs width, case, spaces, and punctuation", () => {
    expect(normalizeAnswer(" ＢＥＥ！ ")).toBe("bee");
    expect(matchesAnswer(" キラキラ 星。", answers.finalMusic)).toBe(true);
  });
});

describe("kana puzzle answers", () => {
  it("accepts configured answers", () => {
    expect(matchesAnswer("時間", answers.introKana)).toBe(true);
    expect(matchesAnswer("じかん", answers.introKana)).toBe(true);
  });
});

describe("compass", () => {
  it("rotates directions by 180 degrees", () => {
    expect(rotateDirection("N", 180)).toBe("S");
    expect(rotateDirection("W", 180)).toBe("E");
  });

  it("moves according to a rotated compass", () => {
    expect(movePoint({ row: 1, col: 3 }, "N", 180)).toEqual({ row: 2, col: 3 });
  });
});

describe("zodiac", () => {
  it("sorts zodiac indexes", () => {
    expect(sortZodiacIndexes([8, 2, 5])).toEqual([2, 5, 8]);
  });

  it("derives the map reuse message from the configured board", () => {
    expect(deriveZodiacWestMessage(mapConfig)).toBe("とらをごかいおせ");
  });
});

describe("tiger taps", () => {
  it("ignores taps before map reuse is unlocked", () => {
    const progress = recordTigerTap(initialProgress);
    expect(progress.tigerTapCount).toBe(0);
    expect(progress.finalUnlocked).toBe(false);
  });

  it("unlocks the final puzzle on the fifth eligible tap", () => {
    let progress = { ...initialProgress, mapReuseUnlocked: true };
    for (let index = 0; index < 4; index += 1) {
      progress = recordTigerTap(progress);
    }
    expect(progress.finalUnlocked).toBe(false);
    progress = recordTigerTap(progress);
    expect(progress.tigerTapCount).toBe(5);
    expect(progress.finalUnlocked).toBe(true);
  });
});

describe("progress storage", () => {
  it("saves, restores, and clears progress", () => {
    const values = new Map<string, string>();
    const storage: Storage = {
      get length() {
        return values.size;
      },
      clear: () => values.clear(),
      getItem: (key) => values.get(key) ?? null,
      key: (index) => Array.from(values.keys())[index] ?? null,
      removeItem: (key) => values.delete(key),
      setItem: (key, value) => values.set(key, value)
    };

    saveProgress({ ...initialProgress, intro1Solved: true }, storage);
    expect(loadProgress(storage).intro1Solved).toBe(true);
    clearProgress(storage);
    expect(loadProgress(storage).intro1Solved).toBe(false);
  });
});
