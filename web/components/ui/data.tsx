import { cn } from "@/lib/cn";

interface PriorityMeterProps {
  label: string;
  /** Số hiện bên phải nhãn, đã có đơn vị. */
  display: string;
  /** Từ 0 tới 1. */
  value: number;
  className?: string;
}

/** Thanh 6 px có nhãn; mức càng cao, màu xanh càng sáng. */
export function PriorityMeter({ label, display, value, className }: PriorityMeterProps) {
  const ratio = Math.min(Math.max(value, 0), 1);
  return (
    <div data-slot="priority-meter" className={cn("grid gap-1.5", className)}>
      <p className="flex items-baseline justify-between gap-3">
        <span className="eyebrow text-muted">{label}</span>
        <span className="font-mono text-sm tabular-nums">{display}</span>
      </p>
      <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={cn(
            "h-full origin-left rounded-full transition-[transform,background-color] duration-500 ease-out",
            ratio < 0.5 ? "bg-accent" : ratio < 0.8 ? "bg-accent-hover" : "bg-accent-fg",
          )}
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>
    </div>
  );
}

interface ConnectorGaugeProps {
  label: string;
  display: string;
  /** Từ 0 tới 1. */
  value: number;
}

const GAUGE_TICKS = 24;

/** Dãy vạch mảnh cho thứ đang vơi dần, ví dụ thời hạn mượn việc của một máy. */
export function ConnectorGauge({ label, display, value }: ConnectorGaugeProps) {
  const filled = Math.round(Math.min(Math.max(value, 0), 1) * GAUGE_TICKS);
  return (
    <div data-slot="connector-gauge" className="grid gap-2">
      <p className="flex items-baseline justify-between gap-2">
        <span className="text-sm text-muted">{label}</span>
        <span className="font-mono text-sm tabular-nums">{display}</span>
      </p>
      <div aria-hidden="true" className="flex h-2.5 justify-between">
        {Array.from({ length: GAUGE_TICKS }, (_, index) => (
          <span
            key={index}
            className={cn(
              "w-0.5 rounded-full transition-colors duration-300",
              index < filled ? "bg-accent-hover" : "bg-white/15",
            )}
          />
        ))}
      </div>
    </div>
  );
}
