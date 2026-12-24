# Feature Specification: Thêm trang Hoàn tiền và viết lại bảng giá theo điều kiện của Paddle

**Feature Branch**: `161-sales-pages`

**Issue**: [#161](https://github.com/tinhonline262/c19-dubbing/issues/161)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #161. Paddle chỉ duyệt website khi có đủ trang Điều khoản, Quyền riêng tư, Hoàn tiền, giá khớp với thứ đang bán và cách liên hệ thấy được từ trang chủ. Bảng giá hiện chỉ để minh họa, và gói Trường học đang mô tả một thứ chưa có.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thêm trang Hoàn tiền và viết lại bảng giá theo điều kiện của Paddle (Priority: P1)

Là khách hàng, tôi biết chính xác mình mua gì và lấy lại tiền thế nào.

**Why this priority**: Thiếu các trang này thì Paddle không duyệt, mọi việc sau đứng lại.

**Independent Test**: Đi hết danh sách kiểm của Paddle trên bản đã deploy.

**Acceptance Scenarios**:

1. **Given** khách mở bảng giá, **When** đọc một gói, **Then** biết số phút, hạn dùng, cách hủy và hoàn tiền.
2. **Given** người duyệt của Paddle mở trang chủ, **When** tìm liên hệ và điều khoản, **Then** thấy trong hai lần bấm.
3. **Given** giá trong cấu hình đổi mà trang chưa đổi, **When** CI chạy, **Then** thất bại, nêu đúng gói lệch giá.

### Edge Cases

- Khách ở nước có thuế: ghi rõ giá chưa gồm thuế, Paddle tính ở bước thanh toán.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi gói MUST ghi đơn vị, hạn dùng, cách hủy và cách hoàn tiền.
- **FR-002**: Trang MUST NOT nêu giá trị tiền của một credit.
- **FR-003**: Trang MUST NOT mô tả tính năng không có trong bản mở bán.
- **FR-004**: Nội dung MUST được owner duyệt trước khi merge.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đạt đủ các mục về website trong danh sách kiểm của Paddle.

## Assumptions

- Ngoài phạm vi: không ghi credit đáng giá bao nhiêu tiền.
- Ngoài phạm vi: không để giá trên web khác giá trong Paddle.
- Ngoài phạm vi: không bật bán thật: việc đó thuộc #112.
- Cần xong trước: #85 (Thêm trang Điều khoản sử dụng và Quyền riêng tư).
- Cần xong trước: #50 (Sửa nội dung trang web cho khớp Phase 1).
- Cần xong trước: #138 (Mở khung thanh toán Paddle ngay trên trang Credit).
