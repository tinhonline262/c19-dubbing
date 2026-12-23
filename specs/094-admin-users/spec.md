# Feature Specification: Cho quản trị viên mời, khóa và mở lại tài khoản

**Feature Branch**: `094-admin-users`

**Issue**: [#94](https://github.com/tinhonline262/c19-dubbing/issues/94)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #94. Production chỉ dành cho người được mời. Owner cần tự mời người mới và khóa tài khoản có vấn đề ngay trên web, không phải sửa cấu hình server.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho quản trị viên mời, khóa và mở lại tài khoản (Priority: P1)

Là owner, tôi nhập một email và người đó vào được ngay.

**Why this priority**: Không mời và khóa được người dùng thì không vận hành được production.

**Independent Test**: Mời một email ở chế độ `dev`, đăng nhập giả bằng email đó, rồi khóa.

**Acceptance Scenarios**:

1. **Given** email chưa được mời, **When** quản trị viên mời, **Then** người đó đăng nhập được ngay, không phải khởi động lại ứng dụng.
2. **Given** email đã được mời, **When** mời lần nữa, **Then** nhận 409 `ALREADY_INVITED`, danh sách không đổi.
3. **Given** người dùng đang có phiên, **When** quản trị viên khóa, **Then** yêu cầu kế tiếp của họ nhận 401; đăng nhập lại thấy thông báo tài khoản bị khóa.
4. **Given** đối tượng là một quản trị viên, **When** bấm khóa, **Then** nhận 409 `INVALID_STATE`, giao diện không hiện nút này.

### Edge Cases

- Email sai dạng: báo lỗi ngay tại ô nhập.
- Khóa người đang có job chạy: job vẫn chạy nốt.
- Hai quản trị viên cùng mời một email.
- Người được mời chưa đăng nhập lần nào: thu hồi được lời mời.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mời, thu hồi, khóa và mở MUST có hiệu lực ngay.
- **FR-002**: Khóa tài khoản MUST NOT xóa dữ liệu của người đó.
- **FR-003**: Bốn thao tác trên MUST ghi nhật ký thao tác.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc mời tới lúc người được mời vào được dưới 1 phút, không cần vào server.
- **SC-002**: Bảng 1.000 tài khoản mở trong 1 giây.

## Assumptions

- Ngoài phạm vi: không gửi email: quản trị viên tự gửi lời nhắn đã chép.
- Ngoài phạm vi: không đổi vai trò của ai.
- Ngoài phạm vi: không xóa tài khoản của người khác: chỉ khóa. Người dùng tự xóa ở #97.
- Cần xong trước: #90 (Mở khu quản trị chỉ quản trị viên vào được, mọi thao tác đều ghi lại).
