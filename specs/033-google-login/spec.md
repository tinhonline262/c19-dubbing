# Feature Specification: Đăng nhập bằng Google, chỉ cho email được mời

**Feature Branch**: `033-google-login`

**Issue**: [#33](https://github.com/tinhonline262/c19-dubbing/issues/33)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #33. Production chỉ dành cho người được mời. Dùng tài khoản Google thì dự án không phải lưu mật khẩu. Người có email trong danh sách mời mới vào được; người khác thấy thông báo rõ ràng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đăng nhập bằng Google, chỉ cho email được mời (Priority: P1)

Là giảng viên được mời, tôi bấm đăng nhập Google và vào được dashboard.

**Why this priority**: Không có đăng nhập thì không thể mở production.

**Independent Test**: Dùng máy chủ OpenID giả trong ca thử.

**Acceptance Scenarios**:

1. **Given** email có trong danh sách mời, **When** đăng nhập Google, **Then** có phiên, `GET /api/v1/me` trả về email, tên và vai trò `USER`.
2. **Given** email có trong `C19_ADMIN_EMAILS`, **When** đăng nhập Google, **Then** `GET /api/v1/me` trả vai trò `ADMIN`.
3. **Given** email không có trong danh sách, **When** đăng nhập Google, **Then** không có phiên, về trang báo chưa được mời.
4. **Given** chưa đăng nhập, **When** gọi `GET /api/v1/jobs`, **Then** nhận 401 dạng JSON, không bị chuyển hướng.
5. **Given** đã đăng nhập, **When** đăng xuất, **Then** cookie cũ không dùng lại được.

### Edge Cases

- Email chưa được Google xác minh.
- Bị xóa khỏi danh sách mời khi còn phiên: mất quyền ở yêu cầu kế tiếp.
- Yêu cầu ghi thiếu mã chống giả mạo: 403.
- Ứng dụng đứng sau proxy HTTPS: địa chỉ quay về phải là `https`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST chỉ cho người trong danh sách mời.
- **FR-002**: Vai trò quản trị MUST chỉ đặt được trên server.
- **FR-003**: Phiên MUST hết hạn sau thời gian cấu hình.
- **FR-004**: Cookie MUST không đọc được bằng JavaScript.
- **FR-005**: Chế độ đăng nhập giả MUST không bật được ở production.

### Key Entities

- **Người dùng**: định danh Google (`sub`), email, tên, vai trò.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi API không thuộc nhóm công khai trong [`rest.md`](../../specs/047-design-docs-update/contracts/rest.md) trả 401 khi chưa đăng nhập.
- **SC-002**: Khởi động với cả `dev` và `prod` thì ứng dụng từ chối chạy.

## Assumptions

- Ngoài phạm vi: không làm mật khẩu, quên mật khẩu hay gửi email.
- Ngoài phạm vi: không làm trang quản lý lời mời: việc đó thuộc #94.
- Ngoài phạm vi: không lưu tài khoản hay phiên vào database: việc đó thuộc #88.
- Ngoài phạm vi: không cho chế độ `dev` bật cùng `prod`.
