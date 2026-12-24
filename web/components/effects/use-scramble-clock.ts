import { useEffect, useEffectEvent, type RefObject } from "react";
import { MOTION_OK } from "@/lib/gsap";

/** Khoảng cách giữa hai khung hình khi chữ đang chạy. */
export const SCRAMBLE_STEP_MS = 40;

/** Phần tử phải hiện từng này mới bắt đầu chạy. */
const START_RATIO = 0.4;

/**
 * Gọi onFrame với số mili giây đã chạy. onFrame trả về thời gian chờ tới khung kế tiếp, hoặc null khi đã xong.
 * Phần tử ra khỏi màn hình thì dừng, vào lại thì chạy tiếp từ chỗ cũ. Bật "giảm chuyển động" thì không gọi lần
 * nào. Đổi `key` thì chạy lại từ đầu.
 */
export function useScrambleClock(
  ref: RefObject<HTMLElement | null>,
  key: string,
  onFrame: (elapsedMs: number) => number | null,
) {
  const advance = useEffectEvent(onFrame);

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia(MOTION_OK).matches) {
      return;
    }
    let elapsedMs = 0;
    let timer: number | undefined;
    const stop = () => {
      window.clearTimeout(timer);
      timer = undefined;
    };
    const run = () => {
      const waitMs = advance(elapsedMs);
      if (waitMs === null) {
        observer.disconnect();
        return;
      }
      timer = window.setTimeout(() => {
        elapsedMs += waitMs;
        run();
      }, waitMs);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry?.isIntersecting) {
          stop();
        } else if (entry.intersectionRatio >= START_RATIO && timer === undefined) {
          run();
        }
      },
      { threshold: [0, START_RATIO] },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [ref, key]);
}
