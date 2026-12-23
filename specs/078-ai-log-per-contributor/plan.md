# Implementation Plan: Tách nhật ký AI theo từng người trong Excel

**Branch**: `078-ai-log-per-contributor` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

`export` gom log theo cặp người và spec để dựng trang thứ ba, và ghi tên những người đã làm vào trang tổng hợp.

## Technical Context

**Language/Version**: Python 3.9 trở lên, chỉ thư viện chuẩn

**Testing**: `unittest`

**Constraints**: cùng dữ liệu vẫn phải ra cùng một tệp

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Biết spec của ai | Theo `author` trong log | Hỏi GitHub người được gán issue: phải gọi mạng, đổi người gán thì báo cáo cũ đổi theo |
| Cách tách từng người | Một trang, mỗi người một dòng cho từng spec | Mỗi người một trang: số trang tăng theo số người, khó so sánh |
| Chi tiết từng việc | Lọc cột "Người chạy" ở trang "Nhật ký" | Chép lại mô tả việc vào trang mới: hai chỗ cùng một nội dung |

## Constitution Check

Đạt. Không thêm thư viện, không đổi dạng dữ liệu đã ghi.
