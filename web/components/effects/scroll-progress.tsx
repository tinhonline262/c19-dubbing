"use client";

import { useEffect, useRef } from "react";

/** Thanh tiến độ đọc. Chỉ đổi transform nên trình duyệt không phải dàn trang lại. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) {
        ref.current.style.transform = `scaleX(${distance > 0 ? Math.min(window.scrollY / distance, 1) : 0})`;
      }
    };
    // Đổi trang hoặc mở câu hỏi làm trang dài ra thì tỷ lệ cũng đổi, dù chưa cuộn.
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-linear-to-r from-accent-deep via-accent to-accent-fg motion-reduce:hidden"
    />
  );
}
