# Feature Specification: Cho quản trị viên xem đơn mua và hỏi lại Stripe

**Feature Branch**: `102-admin-orders`

**Issue**: [#102](https://github.com/tinhonline262/c19-dubbing/issues/102)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #102. Khi khách nói "tôi trả tiền rồi mà chưa có credit", owner cần xem được đơn đó đang ở đâu và xử lý trong một phút, không phải vào database.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho quản trị viên xem đơn mua và hỏi lại Stripe (Priority: P1)

Là owner, tôi trả lời được ngay một khách hỏi về đơn mua.

**Why this priority**: Tiền là chuyện người dùng hỏi gấp nhất.

**Independent Test**: Tạo đơn thử, chặn webhook, trả bằng thẻ thử rồi bấm hỏi lại.

**Acceptance Scenarios**:

1. **Given** đơn kẹt ở `PENDING` dù khách đã trả, **When** bấm "Hỏi lại Stripe", **Then** đơn thành `PAID` và credit được cộng.
2. **Given** đơn đã `PAID`, **When** bấm hỏi lại, **Then** không cộng thêm.
3. **Given** đơn có số tiền không khớp, **When** mở trang đơn mua, **Then** thấy cảnh báo ở đúng dòng đó.

### Edge Cases

- Stripe không trả lời khi hỏi lại: báo lỗi, đơn không đổi.
- Người mua đã xóa tài khoản: hiện "Đã xóa".

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hỏi lại MUST NOT cộng credit lần thứ hai.
- **FR-002**: Hỏi lại MUST ghi nhật ký thao tác.
- **FR-003**: API MUST NOT trả dữ liệu thẻ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Với 50 đơn thử, tổng credit của đơn `PAID` khớp tổng bút toán `PURCHASE`.

## Assumptions

- Ngoài phạm vi: không hoàn tiền trong ứng dụng: hoàn trong trang của Stripe, credit tự trừ theo.
- Ngoài phạm vi: không cho sửa đơn bằng tay.
- Cần xong trước: #101 (Cộng credit đúng một lần khi Stripe báo đã thanh toán).
- Cần xong trước: #94 (Cho quản trị viên mời, khóa và mở lại tài khoản).
