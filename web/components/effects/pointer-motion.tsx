"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK } from "@/lib/gsap";

interface PointerMotionProps {
  children: ReactNode;
  className?: string;
  /** tilt: nghiêng theo chuột. magnetic: bị chuột hút về phía nó. */
  effect: "tilt" | "magnetic";
}

const TILT_DEGREES = 5;
const MAGNETIC_STRENGTH = 0.3;

/** Phản ứng với chuột, bỏ qua cảm ứng. Phỏng theo TiltCard và Magnetic của motion-primitives-website (MIT). */
export function PointerMotion({ children, className, effect }: PointerMotionProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = areaRef.current;
    const target = targetRef.current;
    if (!area || !target) {
      return;
    }
    const media = gsap.matchMedia();
    media.add(`${MOTION_OK} and (hover: hover)`, () => {
      const isTilt = effect === "tilt";
      const options = { duration: 0.5, ease: "power3.out" };
      if (isTilt) {
        gsap.set(target, { transformPerspective: 1000 });
      }
      const moveX = gsap.quickTo(target, isTilt ? "rotationY" : "x", options);
      const moveY = gsap.quickTo(target, isTilt ? "rotationX" : "y", options);

      // Đo trên vùng ngoài đứng yên; đo trên phần đang dịch thì nó sẽ rung.
      const follow = (event: PointerEvent) => {
        const { left, top, width, height } = area.getBoundingClientRect();
        const fromCenterX = event.clientX - left - width / 2;
        const fromCenterY = event.clientY - top - height / 2;
        moveX(isTilt ? (fromCenterX / width) * 2 * TILT_DEGREES : fromCenterX * MAGNETIC_STRENGTH);
        moveY(isTilt ? (-fromCenterY / height) * 2 * TILT_DEGREES : fromCenterY * MAGNETIC_STRENGTH);
      };
      const release = () => {
        moveX(0);
        moveY(0);
      };
      area.addEventListener("pointermove", follow);
      area.addEventListener("pointerleave", release);
      return () => {
        area.removeEventListener("pointermove", follow);
        area.removeEventListener("pointerleave", release);
      };
    });
    return () => media.revert();
  }, [effect]);

  return (
    <div ref={areaRef} className={className}>
      <div ref={targetRef} className={cn(effect === "magnetic" && "w-fit")}>
        {children}
      </div>
    </div>
  );
}
