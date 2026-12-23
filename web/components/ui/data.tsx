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
