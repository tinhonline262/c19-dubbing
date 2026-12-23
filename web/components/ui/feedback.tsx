import { CircleAlert, Info } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ProgressProps {
  label: string;
  /** Từ 0 tới 1. */
  value: number;
  className?: string;
}

export function Progress({ label, value, className }: ProgressProps) {
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-1.5 overflow-hidden rounded-full bg-raised", className)}
    >
      <div
        className="h-full origin-left bg-accent transition-transform duration-300 ease-out"
        style={{ transform: `scaleX(${percent / 100})` }}
      />
    </div>
  );
}

interface AlertProps {
  tone?: "info" | "danger";
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

export function Alert({ tone = "info", title, children, action }: AlertProps) {
  const Icon = tone === "danger" ? CircleAlert : Info;
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-3 rounded-lg border p-4",
        tone === "danger" ? "border-danger/30 bg-danger-soft" : "bg-surface",
      )}
    >
      <Icon aria-hidden="true" className={cn("size-5 shrink-0", tone === "danger" ? "text-danger" : "text-accent-ink")} />
      <div className="grid min-w-48 flex-1 gap-1">
        <p className="font-medium">{title}</p>
        {children && <div className="text-sm text-muted">{children}</div>}
      </div>
      {action}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="grid justify-items-center gap-2 px-6 py-14 text-center">
      <p className="text-heading">{title}</p>
      <p className="max-w-[45ch] text-muted">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-[pulse-dot_1.6s_ease-in-out_infinite] bg-white/10", className)}
    />
  );
}
