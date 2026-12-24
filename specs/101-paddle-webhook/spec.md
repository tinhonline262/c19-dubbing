# Feature Specification: Cộng credit đúng một lần khi Paddle báo đã thanh toán

**Feature Branch**: `101-paddle-webhook`

**Issue**: [#101](https://github.com/tinhonline262/c19-dubbing/issues/101)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #101. Khách có thể trả tiền xong rồi đóng trình duyệt, nên chỉ được cộng credit khi chính Paddle báo. Paddle báo bằng webhook, tức gọi vào một địa chỉ công khai của máy chủ mình; lời báo có thể tới trễ, tới hai lần, hoặc do kẻ khác giả mạo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cộng credit đúng một lần khi Paddle báo đã thanh toán (Priority: P1)

Là khách hàng, tôi trả tiền xong là có credit, kể cả khi mất mạng ngay sau đó.

**Why this priority**: Cộng thiếu thì mất khách, cộng thừa thì mất tiền.

**Independent Test**: Tự ký sự kiện bằng khóa giả trong ca thử; thử tay bằng bộ giả lập sự kiện trong trang của Paddle.

**Acceptance Scenarios**:

1. **Given** đơn `PENDING`, **When** Paddle báo `transaction.completed`, **Then** đơn thành `PAID`, cộng đúng số credit của gói.
2. **Given** sự kiện đó tới lần thứ hai, hoặc hai lần cùng lúc, **When** xử lý, **Then** vẫn chỉ cộng một lần.
3. **Given** chữ ký sai, hoặc sự kiện cũ quá 5 phút, **When** gọi webhook, **Then** nhận 400, không có gì thay đổi.
4. **Given** webhook hỏng, khách đã trả tiền, **When** tới lần hỏi lại kế tiếp, **Then** đơn vẫn thành `PAID`.
5. **Given** Paddle hoàn một nửa tiền của gói 300 credit, **When** sự kiện tới, **Then** trừ 150 credit, số dư có thể âm.

### Edge Cases

- Sự kiện của một đơn không có trong database: ghi log, trả 200.
- Đơn giá trong sự kiện khác với đơn: không cộng, đánh dấu để quản trị viên xem.
- Khách ở nước có thuế: tổng tiền lớn hơn đơn giá, vẫn cộng bình thường.
- Sự kiện hoàn tiền tới trước sự kiện thanh toán.
- Hoàn tiền mới ở `pending_approval`: chưa trừ credit.
- Database lỗi giữa chừng: trả 500 để Paddle gửi lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi đơn MUST được cộng credit đúng một lần.
- **FR-002**: Credit MUST chỉ được cộng khi chữ ký đúng, hoặc khi hỏi thẳng Paddle.
- **FR-003**: Đổi trạng thái đơn và ghi bút toán MUST cùng thành công hoặc cùng thất bại.
- **FR-004**: Webhook MUST trả lời trong 5 giây.
- **FR-005**: Khóa webhook MUST đọc từ biến môi trường và MUST NOT vào log.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Gửi một sự kiện 100 lần từ 10 luồng: có đúng một bút toán.
- **SC-002**: Tắt webhook rồi mua thử: credit tới trong 30 phút.

## Assumptions

- Ngoài phạm vi: không cộng credit dựa vào sự kiện của trình duyệt.
- Ngoài phạm vi: không ghi nguyên nội dung sự kiện vào log.
- Ngoài phạm vi: không tự hoàn tiền từ ứng dụng: hoàn trong trang quản lý của Paddle.
- Ngoài phạm vi: không xử lý khiếu nại với ngân hàng: để #170.
- Cần xong trước: #99 (Tạo đơn mua credit qua Paddle sandbox).
