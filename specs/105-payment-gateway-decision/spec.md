# Feature Specification: Chọn pháp nhân và cổng thu tiền thật

**Feature Branch**: `105-payment-gateway-decision`

**Issue**: [#105](https://github.com/tinhonline262/c19-dubbing/issues/105)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #105. Stripe không nhận doanh nghiệp đăng ký ở Việt Nam: Việt Nam không có trong danh sách trên stripe.com/global khi kiểm ngày 24/12/2026. Chế độ thử vẫn dùng được, nhưng muốn thu tiền thật thì phải chọn hướng khác. Chọn trước khi làm gói theo tháng, để không xây trên một cổng rồi phải bỏ.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chọn pháp nhân và cổng thu tiền thật (Priority: P1)

Là owner, tôi biết sẽ nhận tiền bằng cách nào trước khi nhóm viết thêm mã.

**Why this priority**: Quyết định này chặn mọi việc thu tiền phía sau và có thể mất nhiều tuần giấy tờ.

**Independent Test**: Đọc lại bảng so sánh, mỗi ô có liên kết tới trang gốc.

**Acceptance Scenarios**:

1. **Given** ba hướng đã có đủ thông tin, **When** owner chọn, **Then** tài liệu ghi rõ hướng chọn, lý do và điều kiện để xem lại.

### Edge Cases

- Điều kiện của nhà cung cấp đổi: ghi ngày kiểm ở từng mục.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Quyết định MUST ghi thành tài liệu kèm lý do và ngày kiểm.
- **FR-002**: Hướng được chọn MUST hợp lệ với nơi owner đăng ký kinh doanh.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi ô trong bảng so sánh có nguồn là trang của chính nhà cung cấp.

## Assumptions

- Ngoài phạm vi: không nhờ người khác đứng tên tài khoản thanh toán.
- Ngoài phạm vi: không viết mã trong issue này.
