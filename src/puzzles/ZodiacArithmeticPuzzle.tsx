import { answers } from "../config/answers";
import { AnswerForm } from "../components/AnswerForm";
import { AnimalIcon } from "../components/AnimalIcon";

type Props = {
  solved: boolean;
  mapReuseUnlocked: boolean;
  finalUnlocked: boolean;
  onSolved: () => void;
  onTigerTap: () => void;
};

export function ZodiacArithmeticPuzzle({ solved, mapReuseUnlocked, finalUnlocked, onSolved, onTigerTap }: Props) {
  return (
    <div className="puzzle-body">
      <div className="zodiac-lines">
        <p>
          2 + 1 ={" "}
          <button
            type="button"
            className="inline-tiger"
            aria-label="虎"
            onClick={onTigerTap}
            disabled={!mapReuseUnlocked || finalUnlocked}
          >
            <AnimalIcon label="とら" className="inline-animal-image" />
          </button>
        </p>
        <p>
          <span>10 + 2 =</span>
          <AnimalIcon label="いのしし" className="inline-animal-image" />
        </p>
        <p>9 - 3 = ?</p>
      </div>
      {finalUnlocked ? <p className="unlock-message">最終問題が解禁されました。</p> : null}
      {!solved ? <AnswerForm label="問3の答え" acceptedAnswers={answers.zodiac} onSolved={onSolved} /> : null}
    </div>
  );
}
