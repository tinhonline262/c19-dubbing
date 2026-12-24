# Feature Specification: Mở tài khoản Paddle thật và được duyệt bán

**Feature Branch**: `105-paddle-live-account`

**Issue**: [#105](https://github.com/tinhonline262/c19-dubbing/issues/105)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #105. Owner đã chọn Paddle ngày 24/12/2026, vì Paddle nhận người bán ở Việt Nam, đứng ra bán và lo thuế, hóa đơn; Stripe thì không nhận doanh nghiệp Việt Nam. Việc duyệt tài khoản và website do Paddle quyết, có thể mất nhiều ngày, nên bắt đầu sớm.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mở tài khoản Paddle thật và được duyệt bán (Priority: P1)

Là owner, tôi biết chắc mình bán được và nhận được tiền trước khi mở bán.

**Why this priority**: Không được duyệt thì phải đổi cổng thanh toán, nên cần biết càng sớm càng tốt.

**Independent Test**: Trạng thái tài khoản và tên miền trong trang của Paddle.

**Acceptance Scenarios**:

1. **Given** đủ giấy tờ và website đạt, **When** nộp hồ sơ, **Then** tài khoản và tên miền được duyệt.
2. **Given** Paddle từ chối gói credit trả trước, **When** đọc thư trả lời, **Then** chuyển sang chỉ bán gói tháng, sửa spec của #108.

### Edge Cases

- Paddle đổi điều khoản: ghi ngày kiểm, xem lại trước ngày mở bán.
- Bị từ chối hẳn: quay lại so các cổng khác, `PaymentGateway` cho đổi mà không sửa phần còn lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Quyết định MUST ghi thành tài liệu kèm lý do, nguồn và ngày kiểm.
- **FR-002**: Câu trả lời của Paddle về credit và giọng tổng hợp MUST có trước khi mở bán.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tài khoản ở trạng thái đã xác minh, tên miền đã duyệt.

## Assumptions

- Ngoài phạm vi: không nhờ người khác đứng tên.
- Ngoài phạm vi: không tạo khóa API thật trước khi mọi điều kiện của #112 đạt.
- Ngoài phạm vi: không ghi giấy tờ hay số tài khoản vào repo.
- Cần xong trước: #161 (Thêm trang Hoàn tiền và viết lại bảng giá theo điều kiện của Paddle).
