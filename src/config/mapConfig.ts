import type { Direction } from "../utils/compass";

export type MapCell =
  | { type: "letter"; value: string }
  | { type: "animal"; animal: string; label: string; zodiacIndex?: number; isStart?: boolean }
  | { type: "compass"; rotation: 180 }
  | { type: "empty" };

export type PuzzleMapConfig = {
  rows: number;
  cols: number;
  cells: MapCell[][];
  route: Direction[];
  firstAnswer: string;
  compassRotation: 180;
};

const letter = (value: string): MapCell => ({ type: "letter", value });
const animal = (animalGlyph: string, label: string, zodiacIndex?: number, isStart = false): MapCell => ({
  type: "animal",
  animal: animalGlyph,
  label,
  zodiacIndex,
  isStart
});

// TODO: 本番の最終盤面、動物数、ダミー動物は未確定。設定差し替え前提の仮盤面。
export const mapConfig: PuzzleMapConfig = {
  rows: 6,
  cols: 6,
  route: ["N", "E", "S", "S", "W"],
  firstAnswer: "なつまつり",
  compassRotation: 180,
  cells: [
    [animal("🐭", "ねずみ", 1), letter("と"), letter("つ"), letter("り"), letter("ひ"), letter("ゆ")],
    [animal("🐼", "パンダ"), letter("ね"), letter("ま"), animal("🐮", "うし", 2, true), letter("ら"), letter("そ")],
    [animal("🐴", "うま", 6), letter("い"), letter("つ"), letter("な"), letter("ほ"), { type: "compass", rotation: 180 }],
    [letter("み"), letter("れ"), animal("🐰", "うさぎ", 3), letter("を"), animal("🐵", "さる", 8), letter("せ")],
    [letter("ふ"), letter("こ"), animal("🦊", "きつね"), letter("へ"), animal("🐍", "へび", 5), letter("か")],
    [animal("🐲", "りゅう", 4), letter("ご"), letter("ぬ"), animal("🐑", "ひつじ", 7), letter("お"), letter("す")]
  ]
};
