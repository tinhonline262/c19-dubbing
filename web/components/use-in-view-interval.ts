"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { MOTION_OK } from "@/lib/gsap";

function subscribeToMotionPreference(onChange: () => void): () => void {
  const query = window.matchMedia(MOTION_OK);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Tự chạy, trừ khi hệ điều hành yêu cầu giảm chuyển động; người dùng đổi được bằng nút. */
export function useAutoplay(): [isRunning: boolean, setRunning: (isRunning: boolean) => void] {
  const isMotionAllowed = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(MOTION_OK).matches,
    () => true,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  return [choice ?? isMotionAllowed, setChoice];
}

/** Gọi callback đều đặn, chỉ khi phần tử đang nằm trong khung nhìn. */
export function useInViewInterval(
  target: RefObject<HTMLElement | null>,
  callback: () => void,
  intervalMs: number,
  isRunning: boolean,
): void {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });

  useEffect(() => {
    const element = target.current;
    if (!element || !isRunning) {
      return;
    }
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry?.isIntersecting) {
        timer = window.setInterval(() => latest.current(), intervalMs);
      }
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [target, intervalMs, isRunning]);
}
