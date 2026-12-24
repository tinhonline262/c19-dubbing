import { useEffect, useEffectEvent, type RefObject } from "react";
import { MOTION_OK } from "@/lib/gsap";

const STEP_MS = 40;

/**
 * Gọi onFrame với số mili giây đã trôi từ lúc phần tử vào khung nhìn, tới khi onFrame trả về false.
 * Bật "giảm chuyển động" thì không gọi lần nào. Đổi `key` thì chạy lại từ đầu.
 */
export function useScrambleClock(ref: RefObject<HTMLElement | null>, key: string, onFrame: (elapsedMs: number) => boolean) {
  const advance = useEffectEvent(onFrame);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia(MOTION_OK).matches) {
      return;
    }
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }
        observer.disconnect();
        const startedAt = performance.now();
        timer = window.setInterval(() => {
          if (!advance(performance.now() - startedAt)) {
            window.clearInterval(timer);
          }
        }, STEP_MS);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [ref, key]);
}
