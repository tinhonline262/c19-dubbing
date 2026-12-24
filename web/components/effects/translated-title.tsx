"use client";

import { useRef, useState } from "react";
import { ScrambledWords } from "@/components/effects/scrambled-words";
import { useScrambleClock } from "@/components/effects/use-scramble-clock";
import { cn } from "@/lib/cn";
import { scrambleLines, scrambleWords, type ScrambledWord } from "@/lib/scramble";

/** Mỗi dòng tiếng Việt nhả lâu hơn dòng trên một nhịp. */
const RELEASE_MS = 900;
const RELEASE_STEP_MS = 500;
const HOLD_MS = 2500;
const RETRACT_MS = 700;
const TRANSLATE_MS = 1100;
/** Số ký tự nhiễu ở mép chữ khi thu về và khi nhả bản dịch. */
const NOISY_EDGE = 4;

interface TitleLine {
  text: string;
  highlight?: string;
}

interface TranslatedTitleProps {
  vietnamese: readonly TitleLine[];
  english: readonly TitleLine[];
}

interface TitleFrame {
  vietnamese: ScrambledWord[][] | null;
  english: ScrambledWord[][] | null;
  isTranslated: boolean;
}

const lengthOf = (lines: readonly string[]) => lines.reduce((total, line) => total + line.length, 0);

function titleFrame(elapsedMs: number, vietnamese: readonly string[], english: readonly string[]): TitleFrame {
  const releaseMs = RELEASE_MS + RELEASE_STEP_MS * (vietnamese.length - 1);
  if (elapsedMs < releaseMs) {
    const frame = vietnamese.map((line, index) =>
      scrambleWords(line, (elapsedMs / (RELEASE_MS + RELEASE_STEP_MS * index)) * line.length, line.length),
    );
    return { vietnamese: frame, english: null, isTranslated: false };
  }
  const retractedMs = elapsedMs - releaseMs - HOLD_MS;
  if (retractedMs < 0) {
    return { vietnamese: null, english: null, isTranslated: false };
  }
  if (retractedMs < RETRACT_MS) {
    const visible = lengthOf(vietnamese) * (1 - retractedMs / RETRACT_MS);
    return { vietnamese: scrambleLines(vietnamese, visible - NOISY_EDGE, visible), english: null, isTranslated: false };
  }
  const progress = (retractedMs - RETRACT_MS) / TRANSLATE_MS;
  const visible = progress * (lengthOf(english) + NOISY_EDGE);
  return {
    vietnamese: scrambleLines(vietnamese, 0, 0),
    english: progress < 1 ? scrambleLines(english, visible - NOISY_EDGE, visible) : null,
    isTranslated: true,
  };
}

/**
 * Nhả câu tiếng Việt, dừng một nhịp, thu ngược về rồi nhả bản dịch vào đúng chỗ đó và giữ nguyên.
 * Hai câu chồng lên nhau trong một ô lưới nên phần bên dưới không nhảy. Bật "giảm chuyển động" thì
 * hai câu đứng yên, câu dưới câu trên.
 */
export function TranslatedTitle({ vietnamese, english }: TranslatedTitleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState<TitleFrame>({ vietnamese: null, english: null, isTranslated: false });
  const source = vietnamese.map((line) => line.text);
  const target = english.map((line) => line.text);

  useScrambleClock(ref, [...source, ...target].join("\n"), (elapsedMs) => {
    const next = titleFrame(elapsedMs, source, target);
    setFrame(next);
    return !next.isTranslated || next.english !== null;
  });

  return (
    <span ref={ref} className="grid motion-reduce:gap-3">
      <span className="col-start-1 row-start-1">
        {vietnamese.map((line, index) => (
          <span key={line.text} className="block">
            <ScrambledWords {...line} frame={frame.vietnamese?.[index] ?? null} />
          </span>
        ))}
      </span>
      <span
        lang="en"
        className={cn(
          "col-start-1 serif-accent text-[1.2em] leading-none motion-safe:row-start-1",
          !frame.isTranslated && "motion-safe:invisible",
        )}
      >
        {english.map((line, index) => (
          <span key={line.text} className="block">
            <ScrambledWords {...line} frame={frame.english?.[index] ?? null} />
          </span>
        ))}
      </span>
    </span>
  );
}
