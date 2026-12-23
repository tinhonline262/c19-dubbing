"use client";

import { useEffect, useRef, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

interface HandoffStackProps {
  panels: readonly { title: string; description: string; visual: ReactNode }[];
}

/** Trùng với biến thể stacked trong globals.css. */
const STACKED = "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

/** Tấm sau đang che chỗ vừa nhận focus thì cuộn lùi lại cho thấy. */
function uncover(event: FocusEvent<HTMLLIElement>): void {
  const next = event.currentTarget.nextElementSibling;
  if (!next || !window.matchMedia(STACKED).matches || !event.target.matches(":focus-visible")) {
    return;
  }
  const covered = event.currentTarget.getBoundingClientRect().bottom - next.getBoundingClientRect().top;
  if (covered > 0) {
    window.scrollBy({ top: -covered, behavior: "instant" });
  }
}

/** Các tấm ghim chồng lên nhau khi cuộn; tấm sau trượt lên thì tấm trước lùi và mờ đi. */
export function HandoffStack({ panels }: HandoffStackProps) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(ref.current?.children ?? []);
    const media = gsap.matchMedia();
    media.add(STACKED, () => {
      items.slice(0, -1).forEach((item, index) => {
        const panel = item.firstElementChild;
        if (!panel) {
          return;
        }
        // Chỉ nội dung mờ đi. Nền tấm phải đục, nếu không chữ của tấm nằm dưới lộ xuyên qua.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: items[index + 1], start: "top bottom", end: "top 20%", scrub: true },
          })
          .to(panel, { y: -28, scale: 0.95 }, 0)
          .to(panel.children, { opacity: 0.25 }, 0);
      });
    });
    return () => media.revert();
  }, []);

  return (
    <ol ref={ref} className="grid gap-5">
      {panels.map((panel, index) => (
        <li
          key={panel.title}
          onFocus={uncover}
          style={{ "--i": index } as CSSProperties}
          className="stacked:sticky stacked:top-[calc(5.5rem+var(--i)*1rem)]"
        >
          <article className="grid origin-top grid-cols-1 gap-8 rounded-glass border border-accent-glow/25 bg-linear-to-br from-surface to-canvas p-6 md:p-10 lg:grid-cols-[0.8fr_1fr] lg:items-center stacked:h-[min(34rem,calc(100svh-10rem))]">
            <div className="grid content-center gap-3">
              <p aria-hidden="true" className="w-fit font-display text-figure text-outline">
                {index + 1}
              </p>
              <h3 className="text-title">{panel.title}</h3>
              <p className="max-w-[44ch] text-lead text-white/75">{panel.description}</p>
            </div>
            <div className="min-w-0">{panel.visual}</div>
          </article>
        </li>
      ))}
    </ol>
  );
}
