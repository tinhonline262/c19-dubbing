"use client";

import { useRef, useState } from "react";
import { ScrambledWords } from "@/components/effects/scrambled-words";
import { SCRAMBLE_STEP_MS, useScrambleClock } from "@/components/effects/use-scramble-clock";
import { scrambleWords, type ScrambledWord } from "@/lib/scramble";

interface TextScrambleProps {
  text: string;
  /** Cụm từ trong text được phát sáng. */
  highlight?: string;
  durationMs?: number;
}

/**
 * Chữ nhiễu rồi hiện dần từ trái sang khi vào khung nhìn. Phỏng theo TextScramble của
 * motion-primitives-website (MIT).
 */
export function TextScramble({ text, highlight, durationMs = 900 }: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState<ScrambledWord[] | null>(null);

  useScrambleClock(ref, text, (elapsedMs) => {
    const isRunning = elapsedMs < durationMs;
    setFrame(isRunning ? scrambleWords(text, (elapsedMs / durationMs) * text.length, text.length) : null);
    return isRunning ? SCRAMBLE_STEP_MS : null;
  });

  return (
    <span ref={ref}>
      <ScrambledWords text={text} highlight={highlight} frame={frame} />
    </span>
  );
}
