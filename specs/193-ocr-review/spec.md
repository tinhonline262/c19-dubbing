# Feature Specification: Duyệt mã bằng OpenCodeReview và Claude subscription

**Feature Branch**: `193-ocr-review`

**Issue**: [#193](https://github.com/tinhonline262/c19-dubbing/issues/193)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Cập nhật 2026-12-26**: owner bỏ lượt duyệt AI trên CI. User Story 2 và các yêu cầu về workflow `ai-review` không còn hiệu lực; chỉ còn hook `pre-push` (User Story 1).

**Input**: Issue #193. Workflow `ai-review` cũ cần API key và chưa từng chạy thật. Owner muốn OpenCodeReview (OCR) chọn tệp và khớp rule, còn Claude phân tích bằng tài khoản subscription.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chặn lỗi trước khi push (Priority: P1)

Là người viết mã, tôi biết lỗi nghiêm trọng ngay trên máy, trước khi mở PR.

**Why this priority**: Sửa trên máy nhanh hơn chờ CI.

**Independent Test**: Push một diff có lỗi chèn lệnh vào kho trần cục bộ.

**Acceptance Scenarios**:

1. **Given** diff có lỗi critical hoặc high, **When** push, **Then** push bị chặn, lỗi in kèm tệp và dòng.
2. **Given** diff chỉ có lỗi medium hoặc low, **When** push, **Then** lỗi được in ra và push đi tiếp.
3. **Given** diff có khóa bị lộ hoặc lỗi kiểu TypeScript, **When** push, **Then** push bị chặn trước khi gọi Claude.

### User Story 2 - Nhận xét đúng dòng trong PR (Priority: P1)

Là người duyệt, tôi thấy lỗi critical và high ngay tại dòng gây lỗi, và PR còn lỗi thì job không đạt.

**Why this priority**: Hook có thể bị bỏ qua; CI thì không.

**Independent Test**: Mở PR thử có lỗi cố ý.

**Acceptance Scenarios**:

1. **Given** PR có lỗi critical, **When** workflow chạy, **Then** nhận xét nằm đúng dòng và job fail.
2. **Given** PR nháp, PR của bot hoặc PR từ fork, **When** có commit mới, **Then** job được bỏ qua.
3. **Given** PR chỉ sửa tài liệu, **When** workflow chạy, **Then** job đạt mà không gọi Claude.

### Edge Cases

- Diff rỗng hoặc xóa nhánh: hook thoát ngay.
- Máy thiếu `ocr`, `claude`, `jq`, hoặc chưa đăng nhập: hook báo rồi cho qua.
- Claude không trả kết quả trên CI: job fail, không báo đạt giả.
- Push thêm commit: lỗi cũ không bị nhận xét lần hai.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST xác thực bằng tài khoản subscription và MUST NOT dùng API key.
- **FR-002**: Workflow MUST NOT dùng `pull_request_target` và MUST chỉ có quyền đọc mã, đọc artifact kết quả, ghi nhận xét PR.
- **FR-003**: Rule MUST khớp theo đường dẫn và nằm trong repo.
- **FR-004**: Lượt duyệt MUST NOT sửa mã.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Một lỗi chèn lệnh cố ý bị chặn ở cả hook lẫn PR, đúng dòng.

## Assumptions

- Ngoài phạm vi: không sửa workflow khác, không đặt job thành kiểm tra bắt buộc (owner bật khi tin kết quả).
