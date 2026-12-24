# Tasks: Thêm tầng thương hiệu cho trang giới thiệu

**Input**: [spec.md](./spec.md), [plan.md](./plan.md)

## Phase 1: Nền tảng

- [x] T001 Đổi token màu, thang chữ, ba lớp chữ nhấn trong `web/app/globals.css` và màu shader trong `web/components/effects/signal-colors.ts`
- [x] T002 Cắt phông Inter, Inter Tight còn `ss01`, `cv11` bằng `web/app/fonts/build.sh`

## Phase 2: User Story 1 (P1)

- [x] T003 [US1] Viết `DotButton` và thay mọi nút kêu gọi trên trang giới thiệu
- [x] T004 [US1] Viết `GlassPanel`, `HeroSample` và dựng lại đầu trang chủ
- [x] T005 [US1] Thêm nhãn và từ khóa cho tiêu đề ở mọi trang

## Phase 3: Kiểm chứng

- [x] T006 Đo tương phản 11 trang, xem ở 1440 px và 375 px, có và không có WebGL
- [x] T007 Cập nhật `docs/design-system.md`, trang `/design-system`, `web/README.md`, `web/THIRD_PARTY_NOTICES.md`

## Phase 4: Sửa theo góp ý của owner

- [x] T008 [US1] Bỏ `DotButton`, trả nút và nhãn về kiểu cũ, chỉ giữ màu mới
- [x] T009 [US1] Trả dashboard về kiểu cũ, kiểu mới chỉ bật trên trang giới thiệu
- [x] T010 [US1] Tiêu đề đầu trang nhả từng chữ như bản đầu; trang chủ thu tiếng Việt về rồi nhả bản tiếng Anh
- [x] T011 [US1] Tiêu đề trang chủ lặp tiếng Việt và tiếng Anh, tạm dừng khi ra khỏi màn hình
