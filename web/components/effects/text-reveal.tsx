"use client";

import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK } from "@/lib/gsap";

interface TextRevealProps {
  text: string;
  /** reveal: từng chữ trồi lên khi cuộn tới. scrub: từng chữ sáng dần theo vị trí cuộn. */
  mode?: "reveal" | "scrub";
  /** Từ khóa trong text được phát sáng; một tới hai từ mỗi khối. */
  highlight?: string;
  className?: string;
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

/** Hiện chữ theo từng từ. Phỏng theo WordReveal và TextRevealScrub của motion-primitives-website (MIT). */
export function TextReveal({ text, mode = "reveal", highlight, className }: TextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      if (mode === "scrub") {
        gsap.from(element.children, {
          opacity: 0.18,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: element, start: "top 80%", end: "bottom 45%", scrub: 0.4 },
        });
        return;
      }
      gsap.from(element.children, {
        opacity: 0,
        yPercent: 55,
        filter: "blur(8px)",
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      });
    });
    return () => media.revert();
  }, [text, mode]);

  return (
    <span ref={ref} className={cn("block", className)}>
      {splitWords(text, highlight).map(({ word, isHighlighted }, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className={cn("inline-block", isHighlighted && "text-glow")}>{word}</span>
        </Fragment>
      ))}
    </span>
  );
}
