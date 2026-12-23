"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

interface CountUpProps {
  value: number;
  decimals?: number;
  className?: string;
}

/** Số chạy từ giá trị đang hiện tới giá trị mới, lần đầu khi cuộn tới. */
export function CountUp({ value, decimals = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const format = new Intl.NumberFormat("vi-VN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const text = format.format(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    element.textContent = text;
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const counter = { value: shown.current };
      element.textContent = format.format(counter.value);
      gsap.to(counter, {
        value,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 92%", once: true },
        onUpdate: () => {
          shown.current = counter.value;
          element.textContent = format.format(counter.value);
        },
      });
    });
    return () => media.revert();
    // format được dựng lại mỗi lần vẽ nhưng chỉ phụ thuộc decimals.
  }, [value, decimals, text]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
