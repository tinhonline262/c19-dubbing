"use client";

import { CreditCard, Film, LayoutDashboard, Menu, Server, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/site/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/cn";
import { LIMITS } from "@/lib/workspace";

const LINKS = [
  { href: "/app/", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/app/videos/", label: "Video", icon: Film },
  { href: "/app/workers/", label: "Máy xử lý", icon: Server },
  { href: "/app/billing/", label: "Gói và hạn mức", icon: CreditCard },
  { href: "/app/settings/", label: "Cài đặt", icon: Settings },
] as const;

function Navigation({ label, onNavigate }: { label: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="grid gap-1">
      {LINKS.map(({ href, label: text, icon: Icon }) => {
        const isCurrent = href === "/app/" ? pathname.replace(/\/$/, "") === "/app" : pathname.startsWith(href.slice(0, -1));
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-3 border-l-2 px-3 text-sm transition-colors",
              isCurrent
                ? "border-accent bg-accent-soft text-ink"
                : "border-transparent text-muted hover:bg-white/5 hover:text-ink",
            )}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {text}
          </Link>
        );
      })}
    </nav>
  );
}

export function UploadDialog() {
  return (
    <Dialog
      title="Tải video lên"
      description="Trình duyệt không mở được kết nối TCP, nên tệp đi qua công cụ dòng lệnh."
      trigger={<Button>Tải video lên</Button>}
    >
      <ol className="grid gap-3 text-sm text-muted">
        <li>1. Cài công cụ dòng lệnh c19 trên máy có video.</li>
        <li>2. Đăng nhập bằng tài khoản này rồi chọn tệp. Đứt mạng thì công cụ tự gửi tiếp.</li>
        <li>3. Video hiện ở trang này ngay khi tải xong.</li>
      </ol>
      <p className="border-t pt-4 text-sm text-faint">
        Tối đa {LIMITS.fileMb} MB và {LIMITS.videoMinutes} phút mỗi video. Phần tải lên chưa chạy, có ở giai đoạn 1 trên
        lộ trình.
      </p>
    </Dialog>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="grid min-h-dvh grid-cols-1 content-start lg:grid-cols-[15rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-8 border-r bg-surface p-4 lg:flex">
        <Link href="/" aria-label="c19, trang giới thiệu" className="flex px-3 pt-2">
          <Logo />
        </Link>
        <Navigation label="Chính" />
        <div className="mt-auto grid gap-2 px-3 text-sm text-faint">
          <Badge>Dữ liệu mẫu</Badge>
          <p>Chưa nối máy chủ. Thay đổi ở đây mất khi tải lại trang.</p>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b bg-canvas px-5 lg:hidden">
        <Link href="/" aria-label="c19, trang giới thiệu" className="flex">
          <Logo />
        </Link>
        <div className="flex items-center gap-1">
          <Badge>Dữ liệu mẫu</Badge>
          <Sheet
            title="Menu"
            open={isMenuOpen}
            onOpenChange={setIsMenuOpen}
            trigger={
              <Button variant="ghost" size="icon" aria-label="Mở menu">
                <Menu aria-hidden="true" />
              </Button>
            }
          >
            <Navigation label="Menu" onNavigate={() => setIsMenuOpen(false)} />
          </Sheet>
        </div>
      </header>

      <main className="min-w-0 px-5 py-8 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8">{children}</div>
      </main>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="grid gap-1.5">
        <h1 className="text-2xl font-medium tracking-tight">{title}</h1>
        {description && <div className="max-w-[62ch] text-muted">{description}</div>}
      </div>
      {action}
    </div>
  );
}
