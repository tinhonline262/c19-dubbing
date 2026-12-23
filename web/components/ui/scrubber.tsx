import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

interface ScrubberProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
  /** Câu trình đọc màn hình đọc thay cho con số thô. */
  valueText: string;
  className?: string;
}

/** Thanh kéo mảnh. Vẫn là input gốc nên phím mũi tên, Home, End chạy sẵn. */
export function Scrubber({ label, value, min, max, step, onValueChange, valueText, className }: ScrubberProps) {
  return (
    <input
      type="range"
      data-slot="scrubber"
      aria-label={label}
      aria-valuetext={valueText}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onValueChange(Number(event.target.value))}
      style={{ "--scrub": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      className={cn("scrubber", className)}
    />
  );
}
