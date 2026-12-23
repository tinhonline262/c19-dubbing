"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

interface HorizontalScrollProps {
  heading: ReactNode;
  children: ReactNode;
}

/**
 * Ghim lại rồi đẩy dải thẻ sang ngang khi cuộn xuống. Màn hình hẹp, thấp hoặc giảm chuyển động thì là
 * dải tự cuộn ngang. Phỏng theo HorizontalScrollSection của motion-primitives-website (MIT).
 */
export function HorizontalScroll({ heading, children }: HorizontalScrollProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) {
      return;
    }
    const media = gsap.matchMedia();
    media.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`, () => {
      viewport.scrollLeft = 0;
      gsap.set(viewport, { overflowX: "hidden" });
      const getDistance = () => track.scrollWidth - viewport.clientWidth;
      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top 64px",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => media.revert();
  }, []);

  return (
    // GSAP bọc phần được ghim vào một thẻ riêng, nên React phải giữ một thẻ ngoài ổn định để gỡ.
    <div>
      <div ref={pinRef} className="flex flex-col justify-between lg:min-h-[calc(100svh-4rem)]">
        {heading}
        <div ref={viewportRef} tabIndex={0} className="overflow-x-auto border-t">
          <ol ref={trackRef} className="flex w-max divide-x">
            {children}
          </ol>
        </div>
      </div>
    </div>
  );
}
