"use client";

import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK } from "@/lib/gsap";

interface TextRevealProps {
  text: string;
  /** reveal: từng chữ trồi lên khi cuộn tới. scrub: từng chữ sáng dần theo vị trí cuộn. */
  mode?: "reveal" | "scrub";
  className?: string;
}

/** Hiện chữ theo từng từ. Phỏng theo WordReveal và TextRevealScrub của motion-primitives-website (MIT). */
export function TextReveal({ text, mode = "reveal", className }: TextRevealProps) {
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
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="inline-block">{word}</span>
        </Fragment>
      ))}
    </span>
  );
}
