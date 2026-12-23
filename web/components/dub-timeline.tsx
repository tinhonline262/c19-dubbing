import { cn } from "@/lib/cn";
import { LECTURE, LECTURE_MS } from "@/lib/lecture";

interface DubTimelineProps {
  /** Vị trí phát, mili giây; bỏ trống thì không vẽ vạch phát. */
  positionMs?: number;
  /** Phần tiếng Anh đã xử lý xong, mili giây. */
  readyMs?: number;
}

const toPercent = (ms: number) => `${(ms / LECTURE_MS) * 100}%`;

/** Hai dải câu trên cùng trục thời gian: tiếng gốc ở trên, tiếng Anh ở dưới. */
export function DubTimeline({ positionMs, readyMs = LECTURE_MS }: DubTimelineProps) {
  const isActive = (startMs: number, endMs: number) =>
    positionMs !== undefined && positionMs >= startMs && positionMs < endMs;

  return (
    <div aria-hidden="true" className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 font-mono text-xs text-faint">
      <span>VI</span>
      <div className="relative h-7">
        {LECTURE.map((utterance) => (
          <span
            key={utterance.id}
            className={cn(
              "absolute inset-y-0 rounded-[3px] bg-source transition-opacity",
              positionMs !== undefined && !isActive(utterance.startMs, utterance.endMs) && "opacity-50",
            )}
            style={{ left: toPercent(utterance.startMs), width: toPercent(utterance.endMs - utterance.startMs) }}
          />
        ))}
        {positionMs !== undefined && (
          <span className="absolute -top-1 z-10 h-18 w-px bg-ink" style={{ left: toPercent(positionMs) }} />
        )}
      </div>
      <span>EN</span>
      <div className="relative h-7">
        {LECTURE.map((utterance) => (
          <span
            key={utterance.id}
            className={cn(
              "absolute inset-y-0 rounded-[3px] border transition-colors",
              utterance.dubEndMs > readyMs ? "border-dashed border-line-strong" : "border-transparent bg-accent",
              positionMs !== undefined && !isActive(utterance.dubStartMs, utterance.dubEndMs) && "opacity-60",
            )}
            style={{ left: toPercent(utterance.dubStartMs), width: toPercent(utterance.dubEndMs - utterance.dubStartMs) }}
          />
        ))}
      </div>
    </div>
  );
}
