import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Tự chứa hai phông Inter vì bản Google Fonts phát đã bỏ ss01 và cv11. Cách tạo: web/README.md
const sans = localFont({ src: "./fonts/inter.woff2", weight: "400 600", variable: "--font-inter" });
const display = localFont({ src: "./fonts/inter-tight.woff2", weight: "600 700", variable: "--font-inter-tight" });
const mono = Geist_Mono({ subsets: ["latin", "vietnamese"], variable: "--font-geist-mono" });
// Không có dấu tiếng Việt, nên chỉ dùng cho câu tiếng Anh.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument" });

const FONTS = [sans, display, mono, serif].map((font) => font.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "C19: lồng tiếng Anh cho bài giảng tiếng Việt", template: "%s | C19" },
  description:
    "Tải video bài giảng tiếng Việt lên, nhận lại video có giọng tiếng Anh khớp với từng câu, kèm phụ đề Việt và Anh.",
  openGraph: { type: "website", locale: "vi_VN", siteName: "C19" },
};

// Trùng với --color-canvas; thẻ meta không đọc được biến CSS.
export const viewport: Viewport = { themeColor: "#050812", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={FONTS}>
      <body>{children}</body>
    </html>
  );
}
