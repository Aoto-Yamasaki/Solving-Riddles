import { answers } from "../config/answers";
import { mapConfig, type MapCell } from "../config/mapConfig";
import { AnswerForm } from "../components/AnswerForm";
import { AnimalIcon } from "../components/AnimalIcon";

type Props = {
  solved: boolean;
  onSolved: () => void;
};

function renderCell(cell: MapCell, index: string) {
  if (cell.type === "letter") return <span>{cell.value}</span>;
  if (cell.type === "animal") {
    return (
      <span className="animal-cell-content" title={cell.isStart ? "start" : cell.label} aria-label={cell.label}>
        <AnimalIcon label={cell.label} />
      </span>
    );
  }
  if (cell.type === "compass") {
    return (
      <span className="compass-cell" style={{ rotate: `${cell.rotation}deg` }}>
        <svg aria-hidden="true" viewBox="0 0 72 72" focusable="false">
          <path d="M39 7 L39 65" />
          <path d="M16 47 L58 47" />
          <path d="M39 7 L24 31 L50 31" />
        </svg>
      </span>
    );
  }
  return <span aria-hidden="true" />;
}

export function MapPuzzle({ solved, onSolved }: Props) {
  return (
    <div className="puzzle-body">
      <p>
        牛から <strong>{mapConfig.route.join(" ")}</strong> の順に進め。
      </p>
      <div className="map-grid" style={{ gridTemplateColumns: `repeat(${mapConfig.cols}, minmax(0, 1fr))` }}>
        {mapConfig.cells.flatMap((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div className={`map-cell map-cell-${cell.type}`} key={`${rowIndex}-${colIndex}`}>
              {renderCell(cell, `${rowIndex}-${colIndex}`)}
            </div>
          ))
        )}
      </div>
      {!solved ? <AnswerForm label="問2の答え" acceptedAnswers={answers.map} onSolved={onSolved} /> : null}
    </div>
  );
}
