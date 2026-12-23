"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

/** Cuộn mượt bằng Lenis, thanh tiến độ đọc, và hiện dần mọi phần tử có data-reveal khi cuộn tới. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const lenis = new Lenis({ anchors: { offset: -80 } });
      lenisRef.current = lenis;
      lenis.on("scroll", ({ progress }) => {
        ScrollTrigger.update();
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
      });
      const advance = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.add(advance);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(advance);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    // Đổi trang giữa lúc đang trôi thì bỏ quán tính cũ, giữ vị trí Next vừa đặt.
    lenisRef.current?.stop();
    lenisRef.current?.start();

    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      // Chỉ ẩn phần nằm dưới màn hình đầu, để nội dung đã thấy không bị chớp.
      const targets = gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.9);
      if (targets.length === 0) {
        return;
      }
      gsap.set(targets, { opacity: 0, y: 28 });
      ScrollTrigger.batch(targets, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
      });
    });
    return () => media.revert();
  }, [pathname]);

  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left scale-x-0 bg-accent shadow-glow"
    />
  );
}
