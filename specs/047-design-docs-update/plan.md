# Implementation Plan: Cập nhật tài liệu thiết kế theo các quyết định của Phase 1

**Branch**: `047-design-docs-update` | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Technical Context

**Phạm vi**: `docs/`, README các module, trang web lấy số từ `docs/`, spec của các issue bị thiết kế mới ảnh hưởng. Không có mã backend.

**Testing**: tìm các cụm đã bỏ, kiểm liên kết và mục được issue dẫn tới, `npm test`, `npm run typecheck`, `npm run build`, xem trang bằng trình duyệt.

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Ghép video | Chép nguyên hình H.264, 1,6 giây cho video 5 phút | Mã hóa lại: 27–56 giây trên cùng máy |
| Khi nào đọc được một đoạn | Khi đoạn đó đủ câu dịch; mốc câu kế tiếp có sẵn từ VAD | Chờ bản dịch của cả bài |
| Cách dịch | Cả bài một lượt gọi, nhận dần (owner chọn ngày 24/12/2026) | Dịch riêng từng đoạn: nối tiếp thì chậm gấp đôi, song song thì cần thêm một lượt gọi dựng bảng thuật ngữ |
| Kokoro trong buổi đo | Chỉ so với Piper trên video 5 phút, 1 và 3 máy (owner chọn) | Chạy video 30 phút: hơn nửa giờ mỗi lượt trên một máy |
| Bản mô hình Kokoro | Đo cả fp32 và int8 trên laptop thật rồi chọn | Mặc định int8: chậm gần ba lần trên máy không có VNNI |
| Hợp đồng gRPC, REST | Không chép lại vào `design.md`, chỉ dẫn tới tệp trong `specs/` | Giữ hai bản: đã lệch nhau một lần |
| Hình trong tài liệu | Mermaid, sửa được bằng PR | PNG: bảy hình đã sai mà không có tệp nguồn |
| Ba tầng bộ nhớ đệm dưới | Giữ thiết kế, đếm tỷ lệ trùng trên job thật rồi mới làm | Làm ngay: LLM dịch lại thì chữ đổi, tầng âm thanh ít khi trúng |

## Số đo

Đo ngày 24/12/2026 trên máy 4 vCPU Xeon Platinum 8163, sherpa-onnx 2.0.4, FFmpeg 4.4.2. Kết quả và điều kiện đo ghi ở `docs/design.md`,
mục "So sánh công nghệ" và "Thông số và sức tải". Đây là số để chọn thiết kế, không phải kết quả thí nghiệm của báo cáo: báo
cáo dùng số đo trên bốn laptop (nguyên tắc VIII). Số "chờ LLM" lấy từ công bố của bên thứ ba, chưa đo với khóa thật.

## Constitution Check

Đạt. Đổi hợp đồng trạng thái job đi trước mã (nguyên tắc I): chưa có mã nào dùng nó. Không thêm thư viện.

## Complexity Tracking

PR hơn 400 dòng vì `design.md` sai ở nhiều mục phụ thuộc nhau; sửa từng phần thì giữa hai PR tài liệu tự mâu thuẫn.
