"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/cn";

// Ý tưởng từ SpotlightCard của motion-primitives-website (MIT); dùng biến CSS nên không vẽ lại React.
function trackPointer(event: PointerEvent<HTMLDivElement>): void {
  const { left, top } = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - top}px`);
}

/** Ô có vệt sáng đi theo chuột. */
export function Spotlight({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("group relative", className)} onPointerMove={trackPointer} {...props}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(20rem_circle_at_var(--spot-x,50%)_var(--spot-y,50%),var(--color-accent-soft),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
