import { useId, useState } from "react";
import { matchesAnswer } from "../utils/normalizeAnswer";

type AnswerFormProps = {
  label: string;
  acceptedAnswers: string[];
  onSolved: () => void;
};

export function AnswerForm({ label, acceptedAnswers, onSolved }: AnswerFormProps) {
  const id = useId();
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className="answer-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (matchesAnswer(value, acceptedAnswers)) {
          setMessage("正解です。");
          setValue("");
          onSolved();
          return;
        }
        setMessage("違うようです。");
      }}
    >
      <label htmlFor={id}>{label}</label>
      <div className="answer-row">
        <input id={id} value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" />
        <button type="submit">送信</button>
      </div>
      <p className="form-message" aria-live="polite">{message}</p>
    </form>
  );
}
