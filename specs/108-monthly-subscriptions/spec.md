# Feature Specification: Bán gói theo tháng, tự cấp credit mỗi kỳ

**Feature Branch**: `108-monthly-subscriptions`

**Issue**: [#108](https://github.com/tinhonline262/c19-dubbing/issues/108)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #108. Hiện chỉ bán lẻ từng gói credit, trong khi bảng giá ghi giá theo tháng. Khi thu tiền thật cần gói tự gia hạn, và mỗi kỳ tự cấp credit. Số credit và giá của từng gói đã chốt ở #161.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bán gói theo tháng, tự cấp credit mỗi kỳ (Priority: P1)

Là giảng viên trả theo tháng, đầu mỗi kỳ tôi có đủ credit mà không phải làm gì.

**Why this priority**: Đây là cách bán chính trên bảng giá.

**Independent Test**: Tự ký ba sự kiện gia hạn liên tiếp trong ca thử; gia hạn thật một lần ở sandbox.

**Acceptance Scenarios**:

1. **Given** gói đang chạy, **When** tới kỳ mới và trả tiền thành công, **Then** cộng đúng số credit của gói, một lần.
2. **Given** kỳ mới trả tiền hỏng, **When** Paddle báo `past_due`, **Then** không cấp credit, người dùng thấy cần đổi thẻ.
3. **Given** người dùng hủy giữa kỳ, **When** tới hết kỳ, **Then** vẫn dùng được credit đã có, kỳ sau không bị trừ tiền.

### Edge Cases

- Sự kiện của kỳ mới tới hai lần, hoặc tới trước sự kiện tạo gói.
- Đổi giá trong cấu hình: người đang có gói giữ giá cũ tới khi đổi gói.
- Người dùng xóa tài khoản khi còn gói: phải hủy gói trước.
- Giao dịch 0 đồng do đổi thẻ: không cấp credit.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi kỳ đã trả tiền MUST cấp credit đúng một lần.
- **FR-002**: Hủy gói MUST làm được mà không phải liên hệ ai.
- **FR-003**: Bút toán cũ và cách tính số dư MUST NOT đổi.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đi qua ba kỳ bằng sự kiện tự ký: đúng ba bút toán cấp credit.
- **SC-002**: Một lần gia hạn thật ở sandbox: credit được cộng trong 1 phút.

## Assumptions

- Ngoài phạm vi: không làm đổi gói: việc đó thuộc #110.
- Ngoài phạm vi: không cho một người có hai gói cùng lúc.
- Ngoài phạm vi: không làm credit hết hạn: việc đó thuộc #111.
- Cần xong trước: #101 (Cộng credit đúng một lần khi Paddle báo đã thanh toán).
- Cần xong trước: #138 (Mở khung thanh toán Paddle ngay trên trang Credit).
- Cần xong trước: #161 (Thêm trang Hoàn tiền và viết lại bảng giá theo điều kiện của Paddle).
