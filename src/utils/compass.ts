export type Direction = "N" | "E" | "S" | "W";

export type Point = {
  row: number;
  col: number;
};

const physicalDeltas: Record<Direction, Point> = {
  N: { row: -1, col: 0 },
  E: { row: 0, col: 1 },
  S: { row: 1, col: 0 },
  W: { row: 0, col: -1 }
};

export function rotateDirection(direction: Direction, rotation: 0 | 180): Direction {
  if (rotation === 0) return direction;
  const opposite: Record<Direction, Direction> = { N: "S", E: "W", S: "N", W: "E" };
  return opposite[direction];
}

export function movePoint(point: Point, direction: Direction, rotation: 0 | 180 = 0): Point {
  const physical = rotateDirection(direction, rotation);
  const delta = physicalDeltas[physical];
  return { row: point.row + delta.row, col: point.col + delta.col };
}
