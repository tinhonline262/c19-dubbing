# web

Landing page, web demo, dashboard và hệ thiết kế của C19, viết bằng Next.js.

**Trạng thái:** landing, demo và dashboard chạy được. Demo là bản giả lập, dashboard dùng dữ liệu mẫu trong trình
duyệt. Chưa nối máy điều phối, chưa có đăng nhập và thanh toán.

## Trách nhiệm

- Trang giới thiệu: `/`, `/platform`, `/how-it-works`, `/security`, `/pricing`, `/roadmap`, `/faq`.
- `/demo`: trình xem bài giảng giả lập với bốn trạng thái trong [extension.md](../docs/extension.md).
- `/app/`: dashboard gồm tổng quan, video, máy xử lý, gói, cài đặt. Trang chi tiết là `/app/video/?id=...` vì
  bản xuất tĩnh không có đường dẫn theo mã.
- `/design-system`: xem trực tiếp các token và thành phần. Quy tắc ở
  [design-system.md](../docs/design-system.md).

## Ràng buộc

- Xuất tệp tĩnh (`output: "export"`), nên không dùng được API route, middleware hay render theo yêu cầu. Nghiệp
  vụ nằm ở máy điều phối.
- Số liệu lấy từ [design.md](../docs/design.md), tiến độ lấy từ [phases.md](../docs/phases.md). Đổi ở đó thì sửa
  cả `lib/` và trang lộ trình.
- `lib/` là TypeScript thuần, không React, để chạy ca thử bằng `node --test`.

## Chạy

Cần Node 22.18 trở lên.

```bash
npm ci
npm run dev        # http://localhost:3000
npm test
npm run typecheck
npm run build      # tệp tĩnh nằm ở out/
```

## Cấu trúc

| Thư mục | Nội dung |
| --- | --- |
| `app/(site)/` | Các trang công khai |
| `components/ui/` | Thành phần của hệ thiết kế |
| `components/effects/` | Lưới chấm WebGL, tấm kính, chữ hiện theo cuộn, tấm ghim chồng, số đếm |
| `app/app/`, `components/dashboard/` | Dashboard |
| `components/site/` | Đầu trang, chân trang, khung phần |
| `lib/` | Công thức thời gian, khớp câu, giả lập job, dữ liệu mẫu, nội dung |

Nối máy chủ thật: thay `sampleJobs`, `sampleWorkers` và `tickJobs` trong `workspace-provider.tsx` bằng REST và SSE.

Đổi giá: sửa `monthlyPriceUsd` trong `lib/plans.ts`; trang giá, hỏi đáp và dashboard cùng đổi theo.

## Thư viện

| Thư viện | Lý do |
| --- | --- |
| Next.js, React | Nhiều trang, xuất tĩnh, tối ưu phông chữ; nền từ mẫu murmur |
| Tailwind CSS | Token hệ thiết kế thành lớp dùng chung |
| Base UI | Hộp thoại, tab, công tắc đúng trợ năng mà không áp kiểu |
| GSAP, Lenis | Hiện theo cuộn và cuộn mượt |
| class-variance-authority, clsx, tailwind-merge | Biến thể của thành phần, theo cách của shadcn/ui |
| lucide-react | Biểu tượng |

Inter và Inter Tight nằm trong `app/fonts/`, vì bản Google Fonts phát không có `ss01`, `cv11`. Thêm ký tự ngoài tiếng
Việt và Latin thì sửa dải mã trong `app/fonts/build.sh` rồi chạy lại.

Lưới chấm viết thẳng bằng WebGL, không dùng Three.js, để bớt mã phải tải. Nguồn mã phỏng theo ở
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
