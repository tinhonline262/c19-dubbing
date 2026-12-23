import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-be-vietnam",
});
const mono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "C19: lồng tiếng Anh cho bài giảng tiếng Việt", template: "%s | C19" },
  description:
    "Tải video bài giảng tiếng Việt lên, nhận lại video có giọng tiếng Anh khớp với từng câu, kèm phụ đề Việt và Anh.",
  openGraph: { type: "website", locale: "vi_VN", siteName: "C19" },
};

export const viewport: Viewport = { themeColor: "#050812", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
