import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// Kiểu nút theo mẫu nightshift của ln-dev7/landing-pages (MIT).
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 border font-mono font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-150 active:translate-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Dấu > chỉ để nhìn: phần sau dấu gạch chéo là chữ thay thế rỗng cho trình đọc màn hình.
        primary:
          "border-accent bg-accent bg-scanlines text-white shadow-glow before:content-['>'/''] hover:shadow-glow-strong",
        secondary: "border-accent-ink/60 text-accent-ink hover:border-accent-ink hover:bg-accent-soft hover:text-ink",
        ghost: "border-transparent text-muted hover:text-accent-ink",
        danger: "border-danger/60 text-danger hover:border-danger hover:bg-danger-soft",
      },
      size: {
        sm: "h-8 px-3 text-[0.8125rem]",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-5.5 text-[0.9375rem]",
        icon: "size-10 before:content-none",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ComponentProps<"button"> & Variants) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({ className, variant, size, ...props }: ComponentProps<typeof Link> & Variants) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
