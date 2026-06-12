import type { ReactNode } from "react";

type PuzzleCardProps = {
  locked?: boolean;
  solved?: boolean;
  children: ReactNode;
};

export function PuzzleCard({ locked = false, solved = false, children }: PuzzleCardProps) {
  if (locked) {
    return (
      <section className="puzzle-card puzzle-card-locked">
        <p>未解禁</p>
      </section>
    );
  }

  return (
    <section className={`puzzle-card ${solved ? "is-solved" : ""}`}>
      {children}
      {solved ? <p className="solved-label">解答済み</p> : null}
    </section>
  );
}
