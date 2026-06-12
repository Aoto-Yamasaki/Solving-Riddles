import { useEffect, useRef } from "react";
import { BarlineType, Formatter, Renderer, Stave, StaveNote, Voice } from "vexflow";
import { AnswerForm } from "../components/AnswerForm";
import { braillePuzzle, type BrailleCell } from "../config/braillePuzzle";

type Props = {
  solved: boolean;
  onSolved: () => void;
};

const pitchByRow = ["c/5", "g/4", "c/4"];

function makeHalfNote(keys: string[]) {
  if (keys.length === 0) {
    return new StaveNote({ keys: ["b/4"], duration: "hr", clef: "treble" });
  }

  return new StaveNote({ keys, duration: "h", clef: "treble", autoStem: true });
}

function notesForCell(cell: BrailleCell) {
  const columns = [
    cell.slice(0, 3),
    cell.slice(3, 6)
  ];

  return columns.map((column) => makeHalfNote(column.flatMap((filled, rowIndex) => (filled ? [pitchByRow[rowIndex]] : []))));
}

type BrailleMusicStaffProps = {
  cells: BrailleCell[];
  ariaLabel: string;
};

function BrailleMusicStaff({ cells, ariaLabel }: BrailleMusicStaffProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.replaceChildren();

    const measureWidth = 136;
    const clefWidth = 70;
    const paddingX = 20;
    const width = paddingX * 2 + clefWidth + measureWidth * cells.length;
    const height = 150;
    const renderer = new Renderer(container, Renderer.Backends.SVG);
    renderer.resize(width, height);

    const context = renderer.getContext();
    context.setFillStyle("#181512");
    context.setStrokeStyle("#181512");

    cells.forEach((cell, measureIndex) => {
      const isFirst = measureIndex === 0;
      const isLast = measureIndex === cells.length - 1;
      const x = paddingX + (isFirst ? 0 : clefWidth) + measureIndex * measureWidth;
      const staveWidth = measureWidth + (isFirst ? clefWidth : 0);
      const stave = new Stave(x, 20, staveWidth, { spacingBetweenLinesPx: 12 });

      if (isFirst) stave.addClef("treble");
      if (isLast) stave.setEndBarType(BarlineType.END);
      stave.setContext(context).draw();

      const voice = new Voice({ numBeats: 4, beatValue: 4 }).addTickables(notesForCell(cell));
      new Formatter().joinVoices([voice]).formatToStave([voice], stave, { alignRests: true });
      voice.draw(context, stave);
    });

    const svg = container.querySelector("svg");
    if (svg) {
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      svg.setAttribute("preserveAspectRatio", "xMinYMin meet");
    }
  }, [cells]);

  return (
    <div className="braille-staff-wrap" aria-label={ariaLabel}>
      <div className="braille-vexflow-staff" ref={containerRef} role="img" aria-label={ariaLabel} />
    </div>
  );
}

export function BraillePuzzle({ solved, onSolved }: Props) {
  return (
    <div className="puzzle-body">
      <p>{braillePuzzle.prompt}</p>
      <div className="braille-comparison">
        <div className="braille-comparison-row">
          <BrailleMusicStaff cells={braillePuzzle.example.cells} ariaLabel="点字の読み方を示す例の楽譜" />
          <span className="braille-comparison-label">= {braillePuzzle.example.answer}</span>
        </div>
        <div className="braille-comparison-row">
          <BrailleMusicStaff cells={braillePuzzle.cells} ariaLabel="点字を二分音符に置き換えた本問の楽譜" />
          <span className="braille-comparison-label">= ?</span>
        </div>
      </div>
      {!solved ? <AnswerForm label="問4の答え" acceptedAnswers={braillePuzzle.acceptedAnswers} onSolved={onSolved} /> : null}
    </div>
  );
}
