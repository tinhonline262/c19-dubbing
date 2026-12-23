import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-150 active:translate-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "border-accent bg-accent text-white hover:border-accent-hover hover:shadow-glow",
        secondary: "border-accent-glow/40 text-accent-fg hover:border-accent-glow hover:bg-accent/10 hover:text-ink",
        ghost: "border-transparent text-muted hover:text-accent-fg",
        danger: "border-danger/60 text-danger hover:border-danger hover:bg-danger-soft",
      },
      size: {
        sm: "h-8 px-3.5 text-sm",
        md: "h-10 px-5",
        icon: "size-10",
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
