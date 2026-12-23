export const SITE_URL = "https://dubbing.tkerouters.tech";
export const REPO_URL = "https://github.com/tinhonline262/c19-dubbing";

export const NAV_LINKS = [
  { href: "/platform", label: "Tính năng" },
  { href: "/how-it-works", label: "Cách hoạt động" },
  { href: "/security", label: "Bảo mật" },
  { href: "/pricing", label: "Bảng giá" },
  { href: "/roadmap", label: "Lộ trình" },
  { href: "/faq", label: "Hỏi đáp" },
] as const;

export const FOOTER_GROUPS = [
  {
    title: "Sản phẩm",
    links: [
      { href: "/platform", label: "Tính năng" },
      { href: "/how-it-works", label: "Cách hoạt động" },
      { href: "/demo", label: "Bản demo" },
      { href: "/app/", label: "Dashboard" },
      { href: "/pricing", label: "Bảng giá" },
    ],
  },
  {
    title: "Dự án",
    links: [
      { href: "/roadmap", label: "Lộ trình" },
      { href: "/security", label: "Bảo mật" },
      { href: "/faq", label: "Hỏi đáp" },
      { href: "/design-system", label: "Hệ thiết kế" },
    ],
  },
  {
    title: "Mã nguồn",
    links: [
      { href: REPO_URL, label: "GitHub" },
      { href: `${REPO_URL}/blob/main/docs/README.md`, label: "Tài liệu" },
      { href: `${REPO_URL}/issues/new?template=bug.yml`, label: "Báo lỗi" },
      { href: `${REPO_URL}/blob/main/LICENSE`, label: "Giấy phép MIT" },
    ],
  },
] as const;
