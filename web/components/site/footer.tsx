import Link from "next/link";
import { FOOTER_GROUPS } from "@/lib/site";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-linear-to-b from-flood to-transparent">
      <div className="frame">
        <div className="frame-pad grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="grid content-start gap-4">
            <Logo size="footer" />
            <p className="max-w-[34ch] text-sm text-white/80">
              Lồng tiếng Anh cho video bài giảng tiếng Việt. Sản phẩm đang phát triển, chưa mở cho người dùng.
            </p>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title} className="grid content-start gap-3 text-sm">
              <p className="font-medium">{group.title}</p>
              {group.links.map((link) => (
                <Link key={link.label} href={link.href} className="w-fit text-white/75 transition-colors hover:text-ink">
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <p className="frame-pad border-t py-6 text-sm text-faint">© 2026 Huynh Trong Tinh. Mã nguồn theo giấy phép MIT.</p>
      </div>
    </footer>
  );
}
