"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const CONTROL =
  "h-10 w-full border border-line-strong bg-canvas px-3 text-sm text-ink transition-colors placeholder:text-faint hover:border-white/30 disabled:opacity-50 aria-invalid:border-danger";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: (control: { id: string; "aria-describedby"?: string; "aria-invalid"?: true }) => ReactNode;
}

/** Nhãn, gợi ý và lỗi cho một ô nhập; nối sẵn các thuộc tính trợ năng. */
export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  const message = error ?? hint;
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children({
        id,
        ...(message && { "aria-describedby": `${id}-message` }),
        ...(error && { "aria-invalid": true }),
      })}
      {message && (
        <p id={`${id}-message`} className={cn("text-sm", error ? "text-danger" : "text-faint")}>
          {message}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(CONTROL, className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <span className={cn("relative block", className)}>
      <select className={cn(CONTROL, "appearance-none pr-9")} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-faint"
      />
    </span>
  );
}

interface SwitchProps {
  label: string;
  hint?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function Switch({ label, hint, checked, onCheckedChange }: SwitchProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-6">
      <span className="grid gap-0.5">
        <span className="text-sm font-medium">{label}</span>
        {hint && <span className="text-sm text-faint">{hint}</span>}
      </span>
      <SwitchPrimitive.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="h-6 w-10 shrink-0 rounded-full border border-line-strong bg-canvas p-0.5 transition-colors data-checked:border-accent data-checked:bg-accent"
      >
        <SwitchPrimitive.Thumb className="block size-4.5 rounded-full bg-muted transition-transform duration-200 ease-out data-checked:translate-x-4 data-checked:bg-white" />
      </SwitchPrimitive.Root>
    </label>
  );
}
