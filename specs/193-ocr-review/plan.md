# Implementation Plan: Duyệt mã bằng OpenCodeReview và Claude subscription

**Branch**: `193-ocr-review` | **Date**: 2026-12-24 | **Spec**: [spec.md](./spec.md)

## Summary

Skill `open-code-review-delegate` nằm trong repo cho hook. CI dùng action chính thức `alibaba/open-code-review` với mô hình Claude qua token OAuth (header `Authorization: Bearer`); rule lấy từ nhánh đích và bước cuối chặn job khi có lỗi critical hoặc high.

## Technical Context

**Language/Version**: Bash, GitHub Actions

**Primary Dependencies**: `@alibaba-group/open-code-review` 1.15.1, `alibaba/open-code-review` v1.15.1 (action chính thức)

**Testing**: push thật vào kho trần cục bộ, PR thử

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Nơi đặt rule | `.opencodereview/rule.json` | `.ocr/rules`: OCR không tự đọc tệp này |
| Nguồn finding trong hook | Gọi `claude -p` | Chỉ `ocr delegate preview`: lệnh này liệt kê tệp, không tìm lỗi |
| Bỏ qua tài liệu, tệp khóa | Lọc bằng OCR trong job | `paths-ignore`: kiểm tra bắt buộc sẽ chờ mãi |
| Claude lỗi | Hook cho qua, CI fail | Hook chặn: hết hạn mức thì không ai push được |
| Action CI | `alibaba/open-code-review` v1.15.1, ghim SHA | `anthropics/claude-code-action`: ủy quyền, Claude tự đăng nhận xét |
| Xác thực CI | Token OAuth Claude qua `llm_auth_header: authorization` | Khóa API: trả theo lượng dùng |
| Haiku 5.5 qua OAuth | Proxy cục bộ thêm block `x-anthropic-billing-header` của Claude Code vào `system`; script lấy từ nhánh đích | Gọi thẳng API bằng OAuth: API trả 429 |
| Rủi ro token OAuth | Token gói Pro nằm trong GitHub secret, proxy chạy trên runner và không ghi token | API key riêng: trả theo lượng dùng |
| Rule khi duyệt | Lấy `.opencodereview/rule.json` từ nhánh đích | Rule trong cây làm việc: PR tự nới luật được |

## Constitution Check

Đạt. Không thêm thư viện vào ứng dụng. Khóa chỉ nằm trong GitHub secret.
