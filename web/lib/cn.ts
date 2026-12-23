import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Lớp tự đặt phải khai báo, nếu không tailwind-merge tưởng text-title, bg-scanlines là màu và bỏ nhầm.
const merge = extendTailwindMerge({
  extend: {
    theme: { text: ["display", "figure", "title", "heading", "lead"], shadow: ["glow", "glow-strong"] },
    classGroups: { "bg-image": ["bg-scanlines"] },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return merge(clsx(inputs));
}
