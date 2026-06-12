export type BrailleCell = [boolean, boolean, boolean, boolean, boolean, boolean];

export type BraillePuzzleConfig = {
  title?: string;
  example: {
    cells: BrailleCell[];
    answer: string;
  };
  cells: BrailleCell[];
  prompt: string;
  acceptedAnswers: string[];
  isProductionReady: boolean;
};

function brailleCell(...dots: Array<1 | 2 | 3 | 4 | 5 | 6>): BrailleCell {
  return [1, 2, 3, 4, 5, 6].map((dot) => dots.includes(dot as 1 | 2 | 3 | 4 | 5 | 6)) as BrailleCell;
}

// TODO_PRODUCTION_BRAILLE: 本番用の点字盤面と正解は未確定。公開前に差し替えること。
export const braillePuzzle: BraillePuzzleConfig = {
  title: "裏1: 点字問題",
  prompt: "この楽譜が表すものは？",
  example: {
    cells: [
      brailleCell(5),
      brailleCell(1, 6),
      brailleCell(1, 4, 6),
      brailleCell(1, 3, 4, 6)
    ],
    answer: "楽譜"
  },
  cells: [
    brailleCell(1, 2, 3, 4, 5),
    brailleCell(3, 5, 6),
    brailleCell(5),
    brailleCell(1, 2, 5, 6)
  ],
  acceptedAnswers: ["てんじ", "テンジ", "点字"],
  isProductionReady: false
};
