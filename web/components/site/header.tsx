"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DotButton } from "@/components/ui/dot-button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/cn";
import { NAV_LINKS } from "@/lib/site";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = (className: string) =>
    NAV_LINKS.map((link) => {
      const isCurrent = pathname.startsWith(link.href);
      return (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isCurrent ? "page" : undefined}
          onClick={() => setIsMenuOpen(false)}
          className={cn("transition-colors hover:text-ink", isCurrent ? "text-ink" : "text-muted", className)}
        >
          {link.label}
        </Link>
      );
    });

  return (
    <header className="sticky top-0 z-30 border-b bg-canvas/85 backdrop-blur-md">
      <div className="frame frame-pad flex h-16 items-center justify-between gap-6 lg:border-x-0">
        <Link href="/" aria-label="C19, trang chủ" className="flex">
          <Logo />
        </Link>
        <nav aria-label="Chính" className="hidden items-center gap-6 lg:flex">
          {links("")}
        </nav>
        <div className="flex items-center gap-2">
          <DotButton href="/app/" size="sm" tone="ghost" className="max-sm:hidden">
            Dashboard
          </DotButton>
          <DotButton href="/demo" size="sm">
            Xem demo
          </DotButton>
          <Sheet
            title="Menu"
            open={isMenuOpen}
            onOpenChange={setIsMenuOpen}
            trigger={
              <Button variant="ghost" size="icon" aria-label="Mở menu" className="lg:hidden">
                <Menu aria-hidden="true" />
              </Button>
            }
          >
            <nav aria-label="Menu" className="grid text-lead">
              {links("border-b py-3.5")}
              <Link href="/app/" className="border-b py-3.5 text-muted transition-colors hover:text-ink">
                Dashboard
              </Link>
            </nav>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
