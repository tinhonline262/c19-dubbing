# Feature Specification: Lưu tài khoản, lời mời và phiên đăng nhập trong database

**Feature Branch**: `088-accounts-sessions`

**Issue**: [#88](https://github.com/tinhonline262/c19-dubbing/issues/88)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #88. Danh sách mời đang nằm trong biến môi trường, nên mời thêm một người là phải sửa server và khởi động lại. Phiên đăng nhập nằm trong bộ nhớ, nên mỗi lần deploy mọi người bị đăng xuất, kể cả người đang tải video dở. Issue này đưa cả hai vào database.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lưu tài khoản, lời mời và phiên đăng nhập trong database (Priority: P1)

Là giảng viên, tôi vẫn đang đăng nhập và tải tiếp được video dù hệ thống vừa được cập nhật.

**Why this priority**: Trang quản trị, credit và xóa tài khoản đều cần bảng tài khoản này.

**Independent Test**: Đăng nhập, đóng ứng dụng, mở lại bằng cùng tệp database rồi gọi API bằng cookie cũ.

**Acceptance Scenarios**:

1. **Given** email có trong bảng lời mời, **When** đăng nhập lần đầu, **Then** có tài khoản mới, lời mời được đánh dấu đã nhận.
2. **Given** đang đăng nhập, **When** máy điều phối khởi động lại, **Then** cookie cũ vẫn dùng được.
3. **Given** một người có hai phiên, **When** tài khoản bị khóa, **Then** cả hai phiên nhận 401 ở yêu cầu kế tiếp.
4. **Given** một email bị bỏ khỏi `C19_ADMIN_EMAILS`, **When** ứng dụng khởi động lại, người đó dùng cookie cũ, **Then** `GET /api/v1/me` trả `role` là `USER`.

### Edge Cases

- Người dùng đổi email Google: vẫn nhận ra bằng `sub`, không tạo tài khoản thứ hai.
- Email đã được mời bị xóa ở Google rồi cấp cho người khác: người mới không vào được bằng lời mời cũ.
- Hai lần đăng nhập đầu tiên tới cùng lúc: chỉ có một tài khoản.
- Lời mời viết hoa hoặc có khoảng trắng: vẫn khớp với email thật.
- Thu hồi lời mời của người đã có tài khoản: không có tác dụng, phải khóa tài khoản.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Phiên MUST còn dùng được sau khi ứng dụng khởi động lại.
- **FR-002**: Khóa tài khoản MUST có hiệu lực ở yêu cầu kế tiếp.
- **FR-003**: Vai trò và trạng thái MUST được tính lại ở mỗi yêu cầu.
- **FR-004**: `sub` của Google MUST chỉ nằm ở bảng tài khoản.
- **FR-005**: Phiên lưu trong database MUST NOT chứa token của Google.
- **FR-006**: Migration MUST chạy được trên cả H2 và PostgreSQL.

### Key Entities

- **Tài khoản**: mã do hệ thống sinh, `sub` của Google, email, tên, trạng thái, lần đăng nhập gần nhất.
- **Lời mời**: email, người mời, ngày mời, ngày nhận.
- **Phiên**: thuộc về một tài khoản, có giờ đăng nhập.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Khởi động lại ba lần liên tiếp: cookie vẫn dùng được, một lần tải lên dở vẫn gửi tiếp được.
- **SC-002**: Tài khoản vừa bị khóa không gọi được API nào.

## Assumptions

- Ngoài phạm vi: không làm API hay trang quản trị: việc đó thuộc #90 và #94.
- Ngoài phạm vi: không cho đổi vai trò qua API: muốn thêm quản trị viên thì sửa `C19_ADMIN_EMAILS` trên server.
- Ngoài phạm vi: không chuyển job cũ sang mã tài khoản mới: lúc này mới có dữ liệu thử trên staging, xóa đi được.
- Ngoài phạm vi: không giữ vai trò hay token của Google trong phiên.
- Cần xong trước: #33 (Đăng nhập bằng Google, chỉ cho email được mời).
- Cần xong trước: #54 (Lưu job vào database để khởi động lại không mất).
