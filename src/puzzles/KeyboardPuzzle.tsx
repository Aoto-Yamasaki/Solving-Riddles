import { answers } from "../config/answers";
import { AnswerForm } from "../components/AnswerForm";

type Props = {
  solved: boolean;
  onSolved: () => void;
};

const keys = ["white", "black", "white", "black", "white", "white", "black", "white", "black", "white", "black", "white"];

export function KeyboardPuzzle({ solved, onSolved }: Props) {
  return (
    <div className="puzzle-body">
      <div className="keybox-row">
        {keys.map((color, index) => (
          <div className={`keybox ${color}`} key={index}>
            <span>{index + 1}</span>
          </div>
        ))}
      </div>
      <pre className="puzzle-text">{`6 10 1 5 = かお
12 5 5 = ?`}</pre>
      {!solved ? <AnswerForm label="問5の答え" acceptedAnswers={answers.keyboard} onSolved={onSolved} /> : null}
    </div>
  );
}
