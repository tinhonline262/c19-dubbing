"use client";

import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK } from "@/lib/gsap";

interface WordRevealProps {
  text: string;
  /** Từ khóa trong text được phát sáng; một tới hai từ mỗi khối. */
  highlight?: string;
}

/** Tách thành từng từ và đánh dấu từ nào thuộc cụm cần nhấn. */
function splitWords(text: string, highlight: string | undefined): { word: string; isHighlighted: boolean }[] {
  const from = highlight ? text.indexOf(highlight) : -1;
  const to = from + (highlight?.length ?? 0);
  let position = 0;
  return text.split(" ").map((word) => {
    const start = position;
    position += word.length + 1;
    return { word, isHighlighted: from >= 0 && start >= from && start < to };
  });
}

/**
 * Từng từ sáng dần theo vị trí cuộn, cuộn ngược thì tối lại. Phỏng theo TextRevealScrub của
 * motion-primitives-website (MIT).
 */
export function WordReveal({ text, highlight }: WordRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      gsap.from(element.children, {
        opacity: 0.16,
        ease: "none",
        stagger: 0.1,
        // clamp ở cuối: tiêu đề sát chân trang vẫn sáng hết khi cuộn tới đáy.
        scrollTrigger: { trigger: element, start: "top 92%", end: "clamp(bottom 58%)", scrub: 0.4 },
      });
    });
    return () => media.revert();
  }, [text]);

  return (
    <span ref={ref} className="block">
      {splitWords(text, highlight).map(({ word, isHighlighted }, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className={cn("inline-block", isHighlighted && "text-glow")}>{word}</span>
        </Fragment>
      ))}
    </span>
  );
}
