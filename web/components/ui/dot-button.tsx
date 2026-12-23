import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const dotButtonVariants = cva(
  "group/dot inline-flex shrink-0 items-center rounded-full border font-medium whitespace-nowrap text-ink backdrop-blur-[10px] transition-[background-color,border-color,box-shadow] duration-300 active:translate-px [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        primary: "border-accent-glow/28 bg-accent/10 hover:border-accent-glow/70 hover:bg-accent/20 hover:shadow-glow",
        ghost: "border-line-strong hover:border-accent-glow/50 hover:bg-accent/10",
      },
      size: {
        sm: "gap-2 py-1.5 pr-3.5 pl-3 text-sm",
        md: "gap-2.5 py-[11px] pr-[18px] pl-[13px]",
      },
    },
    defaultVariants: { tone: "primary", size: "md" },
  },
);

const DOT_TONE = { primary: "bg-accent-fg shadow-dot", ghost: "bg-source" } as const;

type DotButtonProps = ComponentProps<typeof Link> & VariantProps<typeof dotButtonVariants>;

/** Nút kêu gọi của trang giới thiệu: chấm sáng phình ra khi rê chuột hoặc focus. Trong ứng dụng thì dùng Button. */
export function DotButton({ className, tone, size, children, ...props }: DotButtonProps) {
  return (
    <Link className={cn(dotButtonVariants({ tone, size }), className)} {...props}>
      <span
        aria-hidden="true"
        className={cn(
          "size-[7px] shrink-0 rounded-full transition-[scale,background-color] duration-[450ms] ease-dot group-hover/dot:scale-260 group-hover/dot:bg-accent group-focus-visible/dot:scale-260 group-focus-visible/dot:bg-accent",
          DOT_TONE[tone ?? "primary"],
        )}
      />
      {children}
    </Link>
  );
}
