# Feature Specification: Thêm trang Điều khoản sử dụng và Quyền riêng tư

**Feature Branch**: `085-legal-pages`

**Issue**: [#85](https://github.com/tinhonline262/c19-dubbing/issues/85)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #85. Muốn màn hình đăng nhập Google hiện tên và logo của C19, Google đòi trang quyền riêng tư nằm cùng tên miền và có liên kết từ trang chủ. Người được mời cũng cần biết video của họ được giữ bao lâu, và phần nào được gửi ra dịch vụ bên ngoài.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thêm trang Điều khoản sử dụng và Quyền riêng tư (Priority: P1)

Là giảng viên được mời, tôi biết video của mình đi đâu trước khi tải lên.

**Why this priority**: Thiếu hai trang này thì chưa nên mời người ngoài.

**Independent Test**: Đọc từng câu và tìm trong spec điều chứng minh câu đó đúng.

**Acceptance Scenarios**:

1. **Given** khách chưa đăng nhập, **When** mở `/privacy`, **Then** đọc được toàn bộ nội dung.
2. **Given** khách ở trang chủ, **When** cuộn xuống chân trang, **Then** thấy liên kết tới cả hai trang.
3. **Given** người dùng muốn xóa dữ liệu, **When** đọc trang quyền riêng tư, **Then** biết phải bấm ở đâu.

### Edge Cases

- Giới hạn đổi trong cấu hình: hai trang lấy số từ cùng một chỗ với các trang khác.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang quyền riêng tư MUST nêu đủ: thu gì, để làm gì, giữ bao lâu, gửi cho ai, cách xóa, cách liên hệ.
- **FR-002**: Trang chủ MUST có liên kết tới trang quyền riêng tư.
- **FR-003**: Nội dung MUST được owner duyệt trước khi merge.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Owner xác minh thương hiệu với Google thành công bằng địa chỉ hai trang này.
- **SC-002**: Số 300 MB, 15 phút và 7 ngày khớp với cấu hình.

## Assumptions

- Ngoài phạm vi: không chép mẫu của công ty khác.
- Ngoài phạm vi: không hứa điều hệ thống chưa làm: đối chiếu từng câu với spec.
- Ngoài phạm vi: không thêm hộp thoại xin phép cookie: trang chỉ dùng cookie đăng nhập.
