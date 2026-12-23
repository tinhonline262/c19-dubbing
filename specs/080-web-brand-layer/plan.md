# Implementation Plan: Thêm tầng thương hiệu cho trang giới thiệu

**Branch**: `080-web-brand-layer` | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Đổi token trong `globals.css`, thêm `GlassPanel`, `HeroSample`, `PriorityMeter`; các trang cũ dùng lại.

## Technical Context

**Language/Version**: TypeScript, Next.js 16, Tailwind CSS 4

**Testing**: `npm test`, `npm run typecheck`, `npm run build`; xem bằng Chromium có WebGL

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| `ss01`, `cv11` của Inter | Tự cắt phông từ bản gốc, để trong `web/app/fonts/` | Google Fonts: bản phát đã bỏ hai tính năng này |
| Instrument Serif không có dấu tiếng Việt | Chỉ dùng cho câu tiếng Anh, thành quy ước | Phông có chân khác: lệch yêu cầu |
| Tên token | `--color-accent-*` để Tailwind sinh lớp | `--dt-accent`: thêm một cách đặt tên thứ hai |
| Nền đầu trang | Giữ `DotTerrain`, `DotGlobe` ở cuối trang | Đổi chỗ: hai phần đang có đều phải làm lại |
| Kiểu nút | Giữ nút cũ, chỉ đổi sang màu mới | `DotButton` dạng viên có chấm: đã làm, owner xem rồi chọn lại nút cũ |
| Mẫu Swarm | Viết theo số liệu owner mô tả | Chép mã: mẫu có bán, không có giấy phép mở |

## Constitution Check

Đạt. Không thêm thư viện; `web/` vẫn xuất tĩnh và không có nghiệp vụ.

## Complexity Tracking

PR hơn 400 dòng vì đổi tên token chạm vào mọi trang; phần cuộn và số liệu đã tách sang #81.
