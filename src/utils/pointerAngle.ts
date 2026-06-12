export function getClockwiseAngleDelta(previous: number, next: number): number {
  let delta = next - previous;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

export function radiansToDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}
