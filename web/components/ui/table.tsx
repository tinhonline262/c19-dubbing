import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Bảng tự cuộn ngang trên màn hình hẹp, không làm tràn trang. */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={props["aria-label"]}>
      <table className={cn("w-full border-collapse text-left text-sm", className)} {...props} />
    </div>
  );
}

export function Th({ className, scope = "col", ...props }: ComponentProps<"th">) {
  return (
    <th scope={scope} className={cn("border-b px-4 py-3 font-medium whitespace-nowrap text-faint site:text-muted", className)} {...props} />
  );
}

export function Td({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("border-b px-4 py-3 align-top", className)} {...props} />;
}
