# Implementation Plan: Duyệt mã bằng OpenCodeReview và Claude subscription

**Branch**: `193-ocr-review` | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Skill `open-code-review-delegate` nằm trong repo. Hook và workflow cùng dùng skill này và cùng `.opencodereview/rule.json`; cả hai đọc kết quả có cấu trúc của Claude để quyết định chặn.

## Technical Context

**Language/Version**: Bash, GitHub Actions

**Primary Dependencies**: `@alibaba-group/open-code-review` 1.15.1, `anthropics/claude-code-action` v1

**Testing**: push thật vào kho trần cục bộ, PR thử

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Nơi đặt rule | `.opencodereview/rule.json` | `.ocr/rules`: OCR không tự đọc tệp này |
| Nguồn finding trong hook | Gọi `claude -p` | Chỉ `ocr delegate preview`: lệnh này liệt kê tệp, không tìm lỗi |
| Bỏ qua tài liệu, tệp khóa | Lọc bằng OCR trong job | `paths-ignore`: kiểm tra bắt buộc sẽ chờ mãi |
| Claude lỗi | Hook cho qua, CI fail | Hook chặn: hết hạn mức thì không ai push được |
| Phiên bản action | SHA của `v1` | Thẻ `v1`: repo ghim mọi action theo SHA |

## Constitution Check

Đạt. Không thêm thư viện vào ứng dụng. Khóa chỉ nằm trong GitHub secret.
