# Tasks: Duyệt mã bằng OpenCodeReview và Claude subscription

**Input**: [spec.md](./spec.md), [plan.md](./plan.md)

## Phase 1: Chuẩn bị

- [x] T001 Đưa skill vào `.claude/skills/open-code-review-delegate/`, viết `.opencodereview/rule.json` và mục Review rules trong `AGENTS.md`

## Phase 2: User Story 1 (P1)

- [x] T002 [US1] Viết `.githooks/pre-push` và thử các ca chặn, cho qua, thiếu công cụ

## Phase 3: User Story 2 (P1)

- [x] T003 [US2] Thay `.github/workflows/ai-review.yml`, bỏ `.github/prompts/pr-review.md`
- [x] T004 [US2] Mở PR thử: nháp bị bỏ qua, nhận xét đúng dòng, job fail khi có lỗi critical
- [x] T005 [US2] Chuyển workflow sang action chính thức `alibaba/open-code-review` với token OAuth Claude; rule lấy từ nhánh đích; thử lại trên PR có lỗi cố ý
- [x] T006 [US2] Sửa các lỗi high OCR nhận xét trên PR 194: hook cảnh báo khi thiếu gitleaks và quét khóa trước khi xét diff rỗng; workflow ghim SHA-256 proxy đã duyệt khi bootstrap
- [x] T007 [US2] Xử lý 2 lỗi high round 2 của OCR trên PR 194: ghi quyết định giữ billing header, rủi ro đã chấp nhận và dự phòng đã kiểm vào proxy và mô tả PR; chỉnh comment workflow nói đúng mức bảo vệ thực tế kèm các lớp bù trừ
- [x] T008 [US2] Xử lý lỗi high round 3 của OCR trên PR 194: ghi rủi ro tồn dư lộ token, lớp bù trừ và phê duyệt của owner khi merge ngay tại bước dùng secret; thêm điều kiện kích hoạt dự phòng billing header cụ thể; lên kế hoạch cứng hóa workflow_run làm follow-up
- [x] T009 [US2] Cứng hóa theo round 4 của OCR: chuyển ai-review sang workflow_run để logic duyệt, rule và proxy luôn nằm ở mã tin cậy của nhánh đích; bước guard lọc nháp/bot/PR đóng/fork; bỏ fallback proxy lấy từ PR; cập nhật rule.json và mô tả PR
- [x] T010 [US2] Xử lý finding medium/low round 4 của OCR trên PR 194: hook bắt buộc findings là mảng (thiếu thì bỏ qua lượt duyệt), fallback `gtimeout`/không timeout trên macOS, stdin rỗng khi chạy tay kiểm HEAD; proxy giới hạn 10MB, lọc header hop-by-hop, đọc cổng từ OCR_PROXY_PORT; workflow so head_sha mới nhất trong guard, group concurrency dự phòng theo run id, comment "nhánh mặc định"
- [x] T011 [US2] Gỡ lượt duyệt AI trên CI theo yêu cầu owner: xóa workflow `ai-review` và proxy LLM, cập nhật rule, AGENTS.md, spec
