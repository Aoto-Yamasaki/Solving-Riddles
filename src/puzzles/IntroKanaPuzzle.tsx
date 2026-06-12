import { answers } from "../config/answers";
import { AnswerForm } from "../components/AnswerForm";
import { AnimalIcon } from "../components/AnimalIcon";

type Props = {
  solved: boolean;
  onSolved: () => void;
};

export function IntroKanaPuzzle({ solved, onSolved }: Props) {
  return (
    <div className="puzzle-body">
      <div className="puzzle-text icon-equations">
        <p>
          <span>33 12 21 →</span>
          <AnimalIcon label="すいか" className="inline-animal-image" />
        </p>
        <p>
          <span>22 43 54 →</span>
          <AnimalIcon label="きつね" className="inline-animal-image" />
        </p>
        <p>32゛ 21 105 → ?</p>
      </div>
      {!solved ? <AnswerForm label="問1の答え" acceptedAnswers={answers.introKana} onSolved={onSolved} /> : null}
    </div>
  );
}
