import { useId, useState } from "react";

const storageKey = "b5-puzzle-final-submission-v4";
const legacyStorageKeys = [
  "b5-puzzle-final-submission",
  "b5-puzzle-final-submission-v2",
  "b5-puzzle-final-submission-v3"
];
const googleFormConfig = {
  actionUrl: import.meta.env.VITE_GOOGLE_FORM_ACTION_URL,
  entries: {
    name: import.meta.env.VITE_GOOGLE_FORM_ENTRY_NAME,
    grade: import.meta.env.VITE_GOOGLE_FORM_ENTRY_GRADE,
    part: import.meta.env.VITE_GOOGLE_FORM_ENTRY_PART,
    thought: import.meta.env.VITE_GOOGLE_FORM_ENTRY_THOUGHT
  }
};

type Submission = {
  name: string;
  grade: string;
  part: string;
  thought: string;
  submittedAt: string;
};

type SubmissionStatus = "idle" | "sending" | "error" | "incomplete";

export function clearFinalSubmission(storage: Storage = window.localStorage) {
  storage.removeItem(storageKey);
  for (const key of legacyStorageKeys) {
    storage.removeItem(key);
  }
}

function isGoogleFormReady() {
  return Boolean(getGoogleFormSettings());
}

function getGoogleFormSettings() {
  const { actionUrl, entries } = googleFormConfig;

  if (!actionUrl || !entries.name || !entries.grade || !entries.part || !entries.thought) {
    return null;
  }

  return {
    actionUrl,
    entries: {
      name: entries.name,
      grade: entries.grade,
      part: entries.part,
      thought: entries.thought
    }
  };
}

async function sendToGoogleForm(submission: Submission) {
  const settings = getGoogleFormSettings();

  if (!settings) {
    return;
  }

  const formData = new FormData();
  formData.append(settings.entries.name, submission.name);
  formData.append(settings.entries.grade, submission.grade);
  formData.append(settings.entries.part, submission.part);
  formData.append(settings.entries.thought, submission.thought);

  await fetch(settings.actionUrl, {
    method: "POST",
    mode: "no-cors",
    body: formData
  });
}

export function FinalSubmissionForm() {
  const nameId = useId();
  const gradeId = useId();
  const partId = useId();
  const thoughtId = useId();
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [part, setPart] = useState("");
  const [thought, setThought] = useState("");
  const [submitted, setSubmitted] = useState<Submission | null>(() => {
    const saved = window.localStorage.getItem(storageKey);
    return saved ? (JSON.parse(saved) as Submission) : null;
  });

  if (submitted) {
    return (
      <div className="final-submission final-submission-complete">
        <h2>提出を受け付けました</h2>
        <p>提出時刻: {new Date(submitted.submittedAt).toLocaleString("ja-JP")}</p>
      </div>
    );
  }

  return (
    <form
      className="final-submission"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!name.trim() || !grade.trim() || !part.trim()) {
          setStatus("incomplete");
          return;
        }

        const nextSubmission = {
          name: name.trim(),
          grade: grade.trim(),
          part: part.trim(),
          thought: thought.trim(),
          submittedAt: new Date().toISOString()
        };
        setStatus("sending");

        try {
          await sendToGoogleForm(nextSubmission);
          window.localStorage.setItem(storageKey, JSON.stringify(nextSubmission));
          setSubmitted(nextSubmission);
        } catch {
          setStatus("error");
        }
      }}
    >
      <h2>最終回答フォーム</h2>
      <p className="form-help">スタバのギフトカードをお渡しするため、名前・学年・パートも入力してください。</p>
      <label htmlFor={nameId}>名前</label>
      <input id={nameId} value={name} onChange={(event) => setName(event.target.value)} />
      <label htmlFor={gradeId}>学年</label>
      <input id={gradeId} value={grade} onChange={(event) => setGrade(event.target.value)} />
      <label htmlFor={partId}>パート</label>
      <input id={partId} value={part} onChange={(event) => setPart(event.target.value)} />
      <label htmlFor={thoughtId}>感想など</label>
      <textarea id={thoughtId} value={thought} onChange={(event) => setThought(event.target.value)} rows={4} />
      {status === "incomplete" ? <p className="form-error">名前・学年・パートを入力してください。</p> : null}
      {status === "error" ? <p className="form-error">送信に失敗しました。通信状況を確認して、もう一度提出してください。</p> : null}
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "送信中" : "提出する"}
      </button>
    </form>
  );
}
