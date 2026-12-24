# Feature Specification: Nối Paddle sandbox vào staging và production

**Feature Branch**: `103-paddle-sandbox-setup`

**Issue**: [#103](https://github.com/tinhonline262/c19-dubbing/issues/103)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #103. Mã mua credit đã chạy trên máy cá nhân. Owner cần tạo tài khoản sandbox, tạo khóa riêng cho từng môi trường và đăng ký địa chỉ nhận webhook.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nối Paddle sandbox vào staging và production (Priority: P1)

Là owner, tôi mua thử được credit trên staging như một khách hàng thật.

**Why this priority**: Webhook chỉ thử được thật khi có địa chỉ công khai.

**Independent Test**: Mua thử trên staging bằng thẻ thử, rồi hoàn tiền trong trang Paddle.

**Acceptance Scenarios**:

1. **Given** staging, **When** mua thử bằng thẻ thử, **Then** credit được cộng trong 1 phút.
2. **Given** staging, đơn đã trả, **When** hoàn tiền trong trang của Paddle, **Then** credit bị trừ lại, chậm nhất 10 phút vì sandbox duyệt hoàn tiền mỗi 10 phút.
3. **Given** production, người dùng thường, **When** mở trang Credit, **Then** không thấy nút mua.

### Edge Cases

- Lớp chống bot chặn nhầm webhook: sandbox chỉ gửi lại 3 lần trong 2 phút, sau đó phải chờ lần hỏi lại đơn.
- Đổi khóa webhook: trong lúc đổi, việc hỏi lại đơn vẫn chạy nên không mất đơn.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Khóa Paddle MUST chỉ nằm trên server.
- **FR-002**: Người dùng thường ở production MUST NOT lấy được credit bằng thẻ thử.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mười lần mua thử trên staging: cả mười đơn `PAID`, sổ credit khớp.

## Assumptions

- Ngoài phạm vi: không dùng tài khoản Paddle thật: việc đó thuộc #105.
- Ngoài phạm vi: không ghi khóa hay mã webhook vào issue, PR hoặc log.
- Cần xong trước: #101 (Cộng credit đúng một lần khi Paddle báo đã thanh toán).
- Cần xong trước: #138 (Mở khung thanh toán Paddle ngay trên trang Credit).
- Cần xong trước: #21 (Bật tự động đưa bản mới lên staging).
