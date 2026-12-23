# Feature Specification: Cho khách tự đổi gói, đổi thẻ và lấy hóa đơn

**Feature Branch**: `110-billing-portal`

**Issue**: [#110](https://github.com/tinhonline262/c19-dubbing/issues/110)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #110. Khách trả tiền thật sẽ cần đổi thẻ, đổi gói và lấy hóa đơn. Tự viết các màn hình này vừa lâu vừa dễ sai, trong khi cổng thanh toán thường có sẵn trang tự phục vụ.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho khách tự đổi gói, đổi thẻ và lấy hóa đơn (Priority: P1)

Là khách hàng, tôi tự lấy được hóa đơn để thanh toán với khoa.

**Why this priority**: Trường học cần hóa đơn mới trả tiền được.

**Independent Test**: Đi hết trang tự phục vụ ở chế độ thử.

**Acceptance Scenarios**:

1. **Given** khách có gói, **When** bấm "Quản lý gói", **Then** mở đúng trang của mình, đổi thẻ được.
2. **Given** khách đổi từ gói 19 $ sang 49 $, **When** tới kỳ sau, **Then** được cấp số credit của gói mới.
3. **Given** khách khiếu nại một giao dịch, **When** cổng thanh toán báo, **Then** credit của đơn đó bị trừ, quản trị viên thấy cảnh báo.

### Edge Cases

- Liên kết trang tự phục vụ hết hạn: bấm lại thì có liên kết mới.
- Khách chưa từng mua: không hiện nút.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Khách MUST chỉ mở được trang quản lý của chính mình.
- **FR-002**: Khách MUST lấy được hóa đơn của mọi lần đã trả.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Khách tự làm được bốn việc mà không cần nhờ: đổi thẻ, đổi gói, hủy gói, tải hóa đơn.

## Assumptions

- Ngoài phạm vi: không tự viết màn hình nhập thẻ hay xuất hóa đơn.
- Ngoài phạm vi: không tự trả lời khiếu nại từ ứng dụng.
- Cần xong trước: #108 (Bán gói theo tháng, tự cấp credit mỗi kỳ).
