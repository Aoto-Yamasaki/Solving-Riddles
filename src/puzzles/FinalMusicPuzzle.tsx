import { useEffect, useRef } from "react";
import { answers } from "../config/answers";
import { AnswerForm } from "../components/AnswerForm";
import { BarlineType, Formatter, Renderer, Stave, StaveNote, Stem, Voice } from "vexflow";
import { FinalSubmissionForm } from "../components/FinalSubmissionForm";

type Props = {
  solved: boolean;
  onSolved: () => void;
};

type MusicDuration = "long" | "short";

type MusicMeasure = {
  pattern: MusicDuration[];
};

const systems: MusicMeasure[][] = [
  [
    { pattern: ["long", "short", "long", "short"] },
    { pattern: ["long", "short", "long", "short"] },
    { pattern: ["long", "long", "short"] },
    { pattern: ["long", "long", "short"] },
    { pattern: ["short", "long"] },
    { pattern: ["short", "long"] },
    { pattern: ["long", "long", "short"] }
  ],
  [
    { pattern: ["short", "short", "long", "short"] },
    { pattern: ["short", "short", "long", "short"] },
    { pattern: ["short"] },
    { pattern: ["short"] },
    { pattern: ["long", "short", "short"] },
    { pattern: ["long", "short", "short"] },
    { pattern: ["long", "short", "long", "short"] }
  ]
];

function durationToEighths(duration: MusicDuration) {
  return duration === "long" ? 2 : 1;
}

function makeNote(duration: MusicDuration) {
  return new StaveNote({
    keys: ["g/4"],
    duration: duration === "long" ? "q" : "8",
    clef: "treble",
    stemDirection: Stem.UP
  });
}

function measureEighths(measure: MusicMeasure) {
  return measure.pattern.reduce((total, duration) => total + durationToEighths(duration), 0);
}

const measureWidth = 156;
const measureRightPaddingRatio = 0.03;

function prepareSvg(container: HTMLDivElement, width: number, height: number) {
  const svg = container.querySelector("svg");
  if (!svg) return;

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.removeAttribute("width");
  svg.removeAttribute("height");
  svg.setAttribute("preserveAspectRatio", "xMinYMin meet");
}

function MusicStaff() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.replaceChildren();

    const paddingX = 22;
    const clefWidth = 64;
    const systemGap = 112;
    const systemTop = [18, 18 + systemGap];
    const systemWidths = systems.map((system) => clefWidth + system.length * measureWidth);
    const width = paddingX * 2 + Math.max(...systemWidths);
    const height = 260;

    const renderer = new Renderer(container, Renderer.Backends.SVG);
    renderer.resize(width, height);

    const context = renderer.getContext();
    context.setFillStyle("#181512");
    context.setStrokeStyle("#181512");

    systems.forEach((system, systemIndex) => {
      let cursorX = paddingX;
      const top = systemTop[systemIndex];

      system.forEach((measure, measureIndex) => {
        const isFirst = measureIndex === 0;
        const isLast = systemIndex === systems.length - 1 && measureIndex === system.length - 1;
        const staveWidth = measureWidth + (isFirst ? clefWidth : 0);
        const stave = new Stave(cursorX, top, staveWidth, { spacingBetweenLinesPx: 9 });

        if (isFirst) stave.addClef("treble");
        if (isLast) stave.setEndBarType(BarlineType.END);
        stave.setContext(context).draw();

        const notes = measure.pattern.map(makeNote);
        const voice = new Voice({ numBeats: measureEighths(measure), beatValue: 8 }).addTickables(notes);
        const measureRightPadding = measureWidth * measureRightPaddingRatio;
        const justifyWidth = stave.getNoteEndX() - stave.getNoteStartX() - Stave.defaultPadding - measureRightPadding;
        new Formatter().joinVoices([voice]).format([voice], justifyWidth, { context, stave });
        voice.draw(context, stave);

        cursorX += staveWidth;
      });
    });

    prepareSvg(container, width, height);
  }, []);

  return (
    <div className="music-staff-wrap" aria-label="五線譜に書かれた問題">
      <div className="music-vexflow-staff" ref={containerRef} role="img" aria-label="四分音符と八分音符で書かれた二段の楽譜" />
    </div>
  );
}

export function FinalMusicPuzzle({ solved, onSolved }: Props) {
  return (
    <div className="puzzle-body final-puzzle">
      <MusicStaff />
      <p>この曲名は？</p>
      {!solved ? <AnswerForm label="問6の答え" acceptedAnswers={answers.finalMusic} onSolved={onSolved} /> : null}
      {solved ? (
        <div className="clear-panel">
          <h2>クリアです</h2>
          <FinalSubmissionForm />
        </div>
      ) : null}
    </div>
  );
}
