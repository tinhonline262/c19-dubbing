import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

/** Lưới 4×4: ô 8, khe 2, vừa đúng 38. Nửa dưới xoay 180° và lệch một ô thành nửa trên. */
const MARK_PATH = "M10 0h28v18h-8V8H18v10h-8ZM0 20h8v10h12V20h8v18H0Z";

/** Tô bằng currentColor nên chạy trên nền tối, nền sáng và khi in một màu. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 38" fill="currentColor" aria-hidden="true" className={cn("size-6.5 shrink-0", className)}>
      <path d={MARK_PATH} />
    </svg>
  );
}

const logoVariants = cva("inline-flex items-center gap-2 leading-none font-semibold tracking-[-0.02em]", {
  variants: {
    size: {
      nav: "text-[0.9375rem]",
      footer: "text-base [&_svg]:size-7",
    },
  },
  defaultVariants: { size: "nav" },
});

export function Logo({ size, className }: VariantProps<typeof logoVariants> & { className?: string }) {
  return (
    <span className={cn(logoVariants({ size }), className)}>
      <LogoMark />
      c19
    </span>
  );
}
