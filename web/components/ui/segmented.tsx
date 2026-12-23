"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

interface SegmentedProps<T extends string> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
}

/** Chọn một trong vài giá trị ngắn. Dùng radio gốc nên phím mũi tên chạy sẵn. */
export function Segmented<T extends string>({ label, options, value, onValueChange, className }: SegmentedProps<T>) {
  const name = useId();
  return (
    <fieldset className={cn("flex w-fit max-w-full border bg-canvas p-0.5 site:rounded-full", className)}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="relative cursor-pointer px-3 py-1.5 font-mono text-[0.8125rem] whitespace-nowrap text-muted transition-colors hover:text-accent-fg has-checked:bg-accent has-checked:bg-scanlines has-checked:font-bold has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-accent-fg site:rounded-full site:text-sm site:has-checked:bg-selected site:has-checked:bg-none site:has-checked:font-normal site:has-checked:text-selected-fg"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onValueChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
