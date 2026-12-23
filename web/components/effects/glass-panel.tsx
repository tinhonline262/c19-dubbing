import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Bản đồ dịch chuyển: kênh đỏ đẩy ngang, kênh xanh lá đẩy dọc. Phần giữa là xám trung tính nên đứng yên,
 * chỉ nền ở sát viền bị bẻ cong.
 */
const RIM_MAP = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
    <linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient>
    <filter id="b"><feGaussianBlur stdDeviation="3"/></filter>
    <rect width="100" height="100" fill="url(#x)"/>
    <rect width="100" height="100" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="7" y="7" width="86" height="86" rx="5" fill="#808080" filter="url(#b)"/>
  </svg>`,
)}`;

const FILTER_ID = "glass-rim";

/**
 * Tấm kính có viền khúc xạ. Mỗi trang chỉ dùng một tấm: bộ lọc chạy lại trên GPU ở mọi khung hình của nền.
 * Trình duyệt không khúc xạ được nền thì còn lại lớp phủ tối và viền sáng, chữ vẫn đọc được.
 */
export function GlassPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative isolate rounded-glass", className)}>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={FILTER_ID} primitiveUnits="objectBoundingBox" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feImage href={RIM_MAP} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="0.22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-[inherit] bg-surface/35"
        style={{ backdropFilter: `blur(3px) url(#${FILTER_ID})` }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-to-br from-accent-fg/70 via-accent-glow/15 to-accent-glow/50 mask-exclude p-px [mask-clip:content-box,border-box] [mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)]"
      />
      {children}
    </div>
  );
}
