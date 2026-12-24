"use client";

import { useRef, useState } from "react";
import { ScrambledWords } from "@/components/effects/scrambled-words";
import { SCRAMBLE_STEP_MS, useScrambleClock } from "@/components/effects/use-scramble-clock";
import { cn } from "@/lib/cn";
import { titleFrame, type TitleFrame } from "@/lib/title-loop";

interface TitleLine {
  text: string;
  highlight?: string;
}

interface TranslatedTitleProps {
  vietnamese: readonly TitleLine[];
  english: readonly TitleLine[];
}

/**
 * Câu tiếng Việt và bản dịch thay phiên nhau ở cùng một chỗ, lặp mãi: nhả từng chữ, dừng một nhịp, thu ngược về.
 * Hai câu chồng lên nhau trong một ô lưới nên phần bên dưới không nhảy. Bật "giảm chuyển động" thì hai câu đứng
 * yên, câu dưới câu trên.
 */
export function TranslatedTitle({ vietnamese, english }: TranslatedTitleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState<TitleFrame | null>(null);
  const source = vietnamese.map((line) => line.text);
  const target = english.map((line) => line.text);

  useScrambleClock(ref, [...source, ...target].join("\n"), (elapsedMs) => {
    const next = titleFrame(elapsedMs, source, target);
    setFrame(next);
    return next.restMs || SCRAMBLE_STEP_MS;
  });

  return (
    <span ref={ref} className="grid motion-reduce:gap-3">
      <span className="col-start-1 row-start-1">
        {vietnamese.map((line, index) => (
          <span key={line.text} className="block">
            <ScrambledWords {...line} frame={frame?.sentences[0]?.[index] ?? null} />
          </span>
        ))}
      </span>
      <span
        lang="en"
        className={cn(
          "col-start-1 serif-accent text-[1.2em] leading-none motion-safe:row-start-1",
          !frame && "motion-safe:opacity-0",
        )}
      >
        {english.map((line, index) => (
          <span key={line.text} className="block">
            <ScrambledWords {...line} frame={frame?.sentences[1]?.[index] ?? null} />
          </span>
        ))}
      </span>
    </span>
  );
}
