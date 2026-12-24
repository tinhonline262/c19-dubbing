# Feature Specification: Cho khách tự đổi gói, đổi thẻ và lấy hóa đơn

**Feature Branch**: `110-billing-portal`

**Issue**: [#110](https://github.com/tinhonline262/c19-dubbing/issues/110)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #110. Khách trả tiền thật sẽ cần đổi thẻ, đổi gói và lấy hóa đơn. Paddle có sẵn trang tự phục vụ cho thẻ, hóa đơn và hủy gói, nên không phải tự viết màn hình nào liên quan tới thẻ. Riêng đổi gói thì trang đó còn trong diện dùng thử phải xin, và nâng gói là thu tiền chênh ngay, nên C19 tự làm phần này.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho khách tự đổi gói, đổi thẻ và lấy hóa đơn (Priority: P1)

Là khách hàng, tôi tự lấy được hóa đơn để thanh toán với khoa.

**Why this priority**: Trường học cần hóa đơn mới trả tiền được.

**Independent Test**: Đi hết trang khách hàng ở sandbox; đổi gói rồi cho gia hạn sớm.

**Acceptance Scenarios**:

1. **Given** khách có gói, **When** bấm "Quản lý thẻ và hóa đơn", **Then** mở đúng trang của mình, đổi thẻ được.
2. **Given** khách đổi từ gói nhỏ sang gói lớn, **When** giữa kỳ, **Then** không bị thu gì, credit kỳ này không đổi.
3. **Given** kỳ mới bắt đầu sau khi đổi gói, **When** trả tiền xong, **Then** được cấp số credit của gói mới, đúng một lần.
4. **Given** khách chỉ mua lẻ, **When** bấm nút, **Then** thấy các lần đã mua và tải được hóa đơn.

### Edge Cases

- Khách chưa từng mua: không hiện nút.
- Đổi gói hai lần trong một kỳ: chỉ gói chọn sau cùng có hiệu lực.
- Đơn mua trước khi lưu mã khách: hóa đơn vẫn nằm trong thư Paddle đã gửi.
- Paddle không trả lời: báo thử lại sau.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Khách MUST chỉ mở được trang của chính mình.
- **FR-002**: Đổi gói MUST NOT thu tiền hay đổi credit của kỳ đang chạy.
- **FR-003**: Khách MUST lấy được hóa đơn của mọi lần đã trả bằng tiền thật.
- **FR-004**: Liên kết của trang khách hàng MUST NOT vào log.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Khách tự làm được bốn việc mà không cần nhờ: đổi thẻ, đổi gói, hủy gói, tải hóa đơn.

## Assumptions

- Ngoài phạm vi: không tự viết màn hình nhập thẻ hay xuất hóa đơn.
- Ngoài phạm vi: không bật đổi gói trong trang khách hàng của Paddle.
- Ngoài phạm vi: không lưu liên kết của trang khách hàng: mỗi lần bấm tạo một liên kết mới.
- Cần xong trước: #108 (Bán gói theo tháng, tự cấp credit mỗi kỳ).
