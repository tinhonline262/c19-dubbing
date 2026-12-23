"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION_OK } from "@/lib/gsap";

// Phỏng theo TextScramble của motion-primitives-website (MIT).
const CHARSET = "ABCDEFGHKLMNOPRSTUVXYabcdeghiklmnopqrstuvxy0123456789";
const STEP_MS = 40;

interface TextScrambleProps {
  text: string;
  durationMs?: number;
}

/**
 * Chữ nhiễu rồi hiện dần từ trái sang khi vào khung nhìn. Chữ thật luôn nằm trong trang và giữ
 * chỗ, nên trình đọc màn hình đọc đúng và dòng không nhảy.
 */
export function TextScramble({ text, durationMs = 900 }: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [scrambled, setScrambled] = useState<string[] | null>(null);
  const words = text.split(" ");

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia(MOTION_OK).matches) {
      return;
    }
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }
        observer.disconnect();
        const startedAt = performance.now();
        timer = window.setInterval(() => {
          const resolved = ((performance.now() - startedAt) / durationMs) * text.length;
          if (resolved >= text.length) {
            window.clearInterval(timer);
            setScrambled(null);
            return;
          }
          const noisy = Array.from(text, (char, index) =>
            char === " " || index < resolved ? char : CHARSET[Math.floor(Math.random() * CHARSET.length)],
          );
          setScrambled(noisy.join("").split(" "));
        }, STEP_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [text, durationMs]);

  return (
    <span ref={ref}>
      {words.map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="relative inline-block">
            <span className={scrambled ? "opacity-0" : undefined}>{word}</span>
            {scrambled && (
              <span aria-hidden="true" className="absolute inset-0 text-accent-ink">
                {scrambled[index]}
              </span>
            )}
          </span>
        </span>
      ))}
    </span>
  );
}
