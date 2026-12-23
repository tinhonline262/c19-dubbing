# Implementation Plan: Thêm nhịp cuộn và bộ hiển thị số liệu cho trang giới thiệu

**Branch**: `081-web-scroll-and-data` | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Technical Context

**Language/Version**: TypeScript, Next.js 16, Tailwind CSS 4, GSAP đã có sẵn

**Testing**: `npm test`, `npm run typecheck`, `npm run build`; xem bằng Chromium

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Thanh tiến độ cũ không bao giờ hiện | Thành phần riêng, chỉ dùng `transform` | Giữ trong `SmoothScroll`: `scale-x-0` của Tailwind 4 nhân với `transform` thành 0 |
| Ghim các tấm | `position: sticky` | Ghim bằng GSAP: thêm thẻ bọc, dễ lệch khi đổi trang |
| Tấm trước mờ đi | Chỉ mờ nội dung, nền giữ đục | Mờ cả tấm: chữ của tấm dưới lộ xuyên qua |
| Chữ sáng theo cuộn | Đổi `TextReveal` thành `WordReveal`, bỏ kiểu hiện một lần | Giữ cả hai: hai hiệu ứng cho cùng một việc |
| Logo khách hàng | Dải tên công nghệ | Logo: dự án chưa có khách hàng |

## Constitution Check

Đạt. Không thêm thư viện, không có nghiệp vụ trong `web/`.

## Complexity Tracking

PR hơn 400 dòng vì mỗi thành phần kèm mẫu trong trang hệ thiết kế; tách nữa thì có thành phần chưa ai dùng.
