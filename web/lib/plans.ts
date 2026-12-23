import { REPO_URL } from "./site.ts";

export interface Plan {
  id: string;
  name: string;
  audience: string;
  monthlyPriceUsd: number;
  priceNote: string;
  isHighlighted: boolean;
  action: { label: string; href: string };
  features: readonly string[];
}

export function formatPrice(usd: number): string {
  return `${usd} $`;
}

export const PLANS: readonly Plan[] = [
  {
    id: "self-hosted",
    name: "Tự chạy",
    audience: "Bạn có sẵn máy và muốn giữ mọi thứ trong mạng của mình.",
    monthlyPriceUsd: 0,
    priceNote: "Mã nguồn mở, giấy phép MIT",
    isHighlighted: false,
    action: { label: "Xem mã nguồn", href: REPO_URL },
    features: [
      "Chạy bằng Docker Compose",
      "Thêm máy xử lý không giới hạn",
      "Tự chọn mô hình và khóa LLM",
      "Hỗ trợ qua GitHub Issues",
    ],
  },
  {
    id: "personal",
    name: "Cá nhân",
    audience: "Giảng viên muốn tải bài lên và nhận kết quả, không phải dựng máy.",
    monthlyPriceUsd: 19,
    priceNote: "mỗi tháng, tính bằng USD",
    isHighlighted: true,
    action: { label: "Xem demo", href: "/demo" },
    features: [
      "Tệp tới 500 MB, dài tới 35 phút",
      "Hai video xử lý cùng lúc",
      "Xem được trong khi đang xử lý",
      "Phụ đề Việt và Anh",
      "Lưu kết quả 7 ngày",
    ],
  },
  {
    id: "campus",
    name: "Trường học",
    audience: "Khoa hoặc trường có nhiều giảng viên và video nội bộ.",
    monthlyPriceUsd: 49,
    priceNote: "mỗi tháng, tính bằng USD",
    isHighlighted: false,
    action: { label: "Xem lộ trình", href: "/roadmap" },
    features: ["Cài trong mạng của trường", "Dùng máy sẵn có để xử lý", "Hạn mức riêng cho từng khoa", "Hỗ trợ triển khai"],
  },
];
