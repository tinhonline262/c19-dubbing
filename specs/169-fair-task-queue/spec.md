# Feature Specification: Chia lượt để video dài không chặn video của người khác

**Feature Branch**: `169-fair-task-queue`

**Issue**: [#169](https://github.com/tinhonline262/c19-dubbing/issues/169)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #169. Hàng đợi hiện phát việc theo thứ tự tới trước. Một người gửi video 15 phút với giọng nặng thì mọi đoạn của họ đứng trước, và người gửi video 1 phút ngay sau đó phải chờ rất lâu. Khách trả tiền sẽ không chấp nhận.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chia lượt để video dài không chặn video của người khác (Priority: P1)

Là người gửi video ngắn, tôi không phải chờ hết video dài của người khác.

**Why this priority**: Khi có nhiều khách, đây là khác biệt giữa chờ 1 phút và chờ 20 phút.

**Independent Test**: Ca thử với hai tài khoản và nhiều máy xử lý giả.

**Acceptance Scenarios**:

1. **Given** A có 30 đoạn chờ, B vừa gửi 2 đoạn, **When** máy rảnh xin việc, **Then** nhận việc của B.
2. **Given** chỉ có việc của A, **When** xin việc, **Then** A dùng được mọi máy, không máy nào ngồi không.
3. **Given** job của A chỉ còn khâu ghép, **When** xin việc, **Then** khâu ghép được làm trước.

### Edge Cases

- Một nghìn việc chờ: chọn việc vẫn dưới 1 ms.
- Tài khoản có việc hỏng phải giao lại: không mất lượt.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Không tài khoản nào MUST bị bỏ đói: việc nào cũng được chọn sau hữu hạn lượt.
- **FR-002**: Mọi ca thử cũ của hàng đợi MUST vẫn đạt.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Giả lập 1 máy, A gửi 15 phút rồi B gửi 1 phút: B xong trước A.

## Assumptions

- Ngoài phạm vi: không ưu tiên theo số tiền đã trả.
- Ngoài phạm vi: không cắt ngang việc đang chạy.
- Ngoài phạm vi: không đoán trước thời gian xong.
- Cần xong trước: #32 (Giao lại việc khi máy xử lý mất liên lạc).
- Cần xong trước: #59 (Chạy một job từ đầu tới cuối bằng động cơ giả).
