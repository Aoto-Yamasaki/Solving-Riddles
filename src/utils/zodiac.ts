import { rotateDirection } from "./compass";
import type { PuzzleMapConfig } from "../config/mapConfig";

export const zodiacAnimals = ["🐭", "🐮", "🐯", "🐰", "🐲", "🐍", "🐴", "🐑", "🐵", "🐔", "🐶", "🐗"];

export function sortZodiacIndexes(indexes: number[]): number[] {
  return [...indexes].sort((a, b) => a - b);
}

export function deriveZodiacWestMessage(mapConfig: PuzzleMapConfig): string {
  const targets = mapConfig.cells
    .flatMap((row, rowIndex) =>
      row.map((cell, colIndex) => ({ cell, row: rowIndex, col: colIndex }))
    )
    .filter((item) => item.cell.type === "animal" && typeof item.cell.zodiacIndex === "number")
    .sort((a, b) => (a.cell.type === "animal" ? a.cell.zodiacIndex ?? 99 : 99) - (b.cell.type === "animal" ? b.cell.zodiacIndex ?? 99 : 99));

  return targets
    .map(({ row, col }) => {
      const west = rotateDirection("W", mapConfig.compassRotation);
      const point = west === "E" ? { row, col: col + 1 } : west === "W" ? { row, col: col - 1 } : west === "N" ? { row: row - 1, col } : { row: row + 1, col };
      const cell = mapConfig.cells[point.row]?.[point.col];
      return cell?.type === "letter" ? cell.value : "";
    })
    .join("");
}
