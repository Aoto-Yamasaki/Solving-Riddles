import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { PuzzleCard } from "../components/PuzzleCard";
import { siteText } from "../config/siteText";
import { clearProgress, loadProgress, saveProgress } from "./storage";
import { initialProgress, recordTigerTap, type ProgressState } from "./progress";
import { IntroKanaPuzzle } from "../puzzles/IntroKanaPuzzle";
import { MapPuzzle } from "../puzzles/MapPuzzle";
import { ZodiacArithmeticPuzzle } from "../puzzles/ZodiacArithmeticPuzzle";
import { BraillePuzzle } from "../puzzles/BraillePuzzle";
import { KeyboardPuzzle } from "../puzzles/KeyboardPuzzle";
import { MapReuseInstruction } from "../puzzles/MapReuseInstruction";
import { FinalMusicPuzzle } from "../puzzles/FinalMusicPuzzle";
import { clearFinalSubmission } from "../components/FinalSubmissionForm";
import { hasSiteAccess } from "./accessGate";

const resetKeySequence = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

type PuzzleTab = {
  id: string;
  order: number;
  label: string;
  solved: boolean;
  content: ReactNode;
};

export function App() {
  const [accessGranted] = useState(() => hasSiteAccess());
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activePuzzleId, setActivePuzzleId] = useState("q1");
  const [transitionFlash, setTransitionFlash] = useState(false);
  const previousPuzzleCount = useRef(1);
  const [clockTrace, setClockTrace] = useState<{ active: boolean; progress: number; targetMode: "morning" | "night" }>({
    active: false,
    progress: 0,
    targetMode: "night"
  });

  useEffect(() => {
    saveProgress(progress);
    document.documentElement.dataset.mode = progress.siteMode;
  }, [progress]);

  const resetAllProgress = () => {
    const shouldReset = window.confirm("進捗をリセットしますか？");
    if (!shouldReset) return;
    clearProgress();
    clearFinalSubmission();
    setProgress(initialProgress);
    setActivePuzzleId("q1");
    setClockTrace({ active: false, progress: 0, targetMode: "night" });
    document.documentElement.dataset.mode = initialProgress.siteMode;
  };

  useEffect(() => {
    let keyIndex = 0;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const expected = resetKeySequence[keyIndex];

      if (key === expected) {
        keyIndex += 1;
        if (keyIndex === resetKeySequence.length) {
          keyIndex = 0;
          resetAllProgress();
        }
        return;
      }

      keyIndex = key === resetKeySequence[0] ? 1 : 0;
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const updateProgress = (patch: Partial<ProgressState>) => {
    setProgress((current) => ({ ...current, ...patch }));
  };

  const unlockNight = () => {
    setTransitionFlash(true);
    updateProgress({ siteMode: "night", highZoneUnlocked: true });
    window.setTimeout(() => setTransitionFlash(false), 1400);
  };

  const rewindMorning = () => {
    setTransitionFlash(true);
    updateProgress({ siteMode: "morning" });
    window.setTimeout(() => setTransitionFlash(false), 1400);
  };

  const unlockedPuzzleTabs: PuzzleTab[] = [
    {
      id: "q1",
      order: 1,
      label: "問1",
      solved: progress.intro1Solved,
      content: <IntroKanaPuzzle solved={progress.intro1Solved} onSolved={() => updateProgress({ intro1Solved: true })} />
    },
    ...(progress.intro1Solved
      ? [{
          id: "q2",
          order: 2,
          label: "問2",
          solved: progress.intro2Solved,
          content: (
            <MapPuzzle
              solved={progress.intro2Solved}
              onSolved={() => updateProgress({ intro2Solved: true })}
            />
          )
        }]
      : []),
    ...(progress.intro2Solved
      ? [{
          id: "q3",
          order: 3,
          label: "問3",
          solved: progress.intro3Solved,
          content: (
            <ZodiacArithmeticPuzzle
              solved={progress.intro3Solved}
              mapReuseUnlocked={progress.mapReuseUnlocked}
              finalUnlocked={progress.finalUnlocked}
              onSolved={() => updateProgress({ intro3Solved: true, transitionInstructionShown: true })}
              onTigerTap={() => setProgress((current) => recordTigerTap(current))}
            />
          )
        }]
      : []),
    ...(progress.highZoneUnlocked
      ? [{
          id: "q4",
          order: 4,
          label: "問4",
          solved: progress.brailleSolved,
          content: <BraillePuzzle solved={progress.brailleSolved} onSolved={() => updateProgress({ brailleSolved: true })} />
        }]
      : []),
    ...(progress.brailleSolved
      ? [{
          id: "q5",
          order: 5,
          label: "問5",
          solved: progress.keyboardSolved,
          content: <KeyboardPuzzle solved={progress.keyboardSolved} onSolved={() => updateProgress({ keyboardSolved: true, mapReuseUnlocked: true })} />
        }]
      : []),
    ...(progress.finalUnlocked
      ? [{
          id: "q6",
          order: 6,
          label: "問6",
          solved: progress.finalSolved,
          content: <FinalMusicPuzzle solved={progress.finalSolved} onSolved={() => updateProgress({ finalSolved: true })} />
        }]
      : [])
  ];

  const puzzleTabs = unlockedPuzzleTabs.filter((tab) => {
    const isMorningQuestion = tab.order <= 3;
    return progress.siteMode === "morning" ? isMorningQuestion : !isMorningQuestion;
  });

  const activePuzzle = puzzleTabs.find((tab) => tab.id === activePuzzleId) ?? puzzleTabs[puzzleTabs.length - 1];
  useEffect(() => {
    const activeStillExists = puzzleTabs.some((tab) => tab.id === activePuzzleId);
    if (!activeStillExists && puzzleTabs.length > 0) {
      setActivePuzzleId(puzzleTabs[puzzleTabs.length - 1].id);
      previousPuzzleCount.current = puzzleTabs.length;
      return;
    }

    if (puzzleTabs.length > previousPuzzleCount.current) {
      setActivePuzzleId(puzzleTabs[puzzleTabs.length - 1].id);
    }
    previousPuzzleCount.current = puzzleTabs.length;
  }, [activePuzzleId, puzzleTabs]);

  if (!accessGranted) {
    document.documentElement.dataset.mode = "morning";
    return (
      <div className="app-shell morning">
        <main className="main-flow">
          <section className="access-gate-panel">
            <p>このサイトは、配布されたQRコードまたは専用リンクからアクセスしてください。</p>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className={`app-shell ${progress.siteMode} ${transitionFlash ? "transition-flash" : ""}`}>
      <div
        className={`mode-trace-overlay ${clockTrace.active ? "is-active" : ""}`}
        data-target-mode={clockTrace.targetMode}
        style={
          {
            "--trace-progress": clockTrace.progress
          } as CSSProperties
        }
      />
      <SiteHeader
        mode={progress.siteMode}
        canTraceClock={progress.intro3Solved}
        onClockAdvance={unlockNight}
        onClockRewind={rewindMorning}
        onClockTraceChange={setClockTrace}
        onSecretReset={resetAllProgress}
      />
      <main className="main-flow">
        <section className="notice-panel hero-panel">
          <div className="hero-copy">
            <div className="notice-lines">
              {siteText.introNotice.map((line) => <p key={line}>{line}</p>)}
            </div>
          </div>
        </section>

        {activePuzzle ? (
          <section className="puzzle-tabs-shell" aria-label="問題タブ">
            <div className="puzzle-tabs" role="tablist" aria-label="解禁済みの問題">
              {puzzleTabs.map((tab) => (
                <button
                  key={tab.id}
                  id={`${tab.id}-tab`}
                  type="button"
                  className={`puzzle-tab ${tab.id === activePuzzle.id ? "is-active" : ""} ${tab.solved ? "is-solved" : ""}`}
                  role="tab"
                  aria-selected={tab.id === activePuzzle.id}
                  aria-controls={`${tab.id}-panel`}
                  onClick={() => setActivePuzzleId(tab.id)}
                >
                  <span>{tab.label}</span>
                  {tab.solved ? <span className="tab-solved-mark" aria-label="解答済み">●</span> : null}
                </button>
              ))}
            </div>
            <div id={`${activePuzzle.id}-panel`} role="tabpanel" aria-labelledby={`${activePuzzle.id}-tab`}>
              <PuzzleCard solved={activePuzzle.solved}>
                {activePuzzle.content}
              </PuzzleCard>
            </div>
          </section>
        ) : null}

        {progress.transitionInstructionShown && progress.siteMode === "morning" ? (
          <div className="instruction-band">
            {siteText.transitionInstruction.map((line) => <p key={line}>{line}</p>)}
          </div>
        ) : null}

        {progress.mapReuseUnlocked && progress.siteMode === "night" ? <MapReuseInstruction /> : null}
      </main>

    </div>
  );
}
