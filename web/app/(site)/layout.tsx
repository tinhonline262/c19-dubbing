import type { ReactNode } from "react";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-20 bg-accent px-4 py-2 text-sm font-medium text-white focus:translate-y-0"
      >
        Tới nội dung chính
      </a>
      <Header />
      <main id="main" data-surface="site">{children}</main>
      <Footer />
      <SmoothScroll />
      <ScrollProgress />
    </>
  );
}
