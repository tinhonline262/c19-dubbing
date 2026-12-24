# Feature Specification: Bắt buộc quản trị viên đăng nhập bằng xác minh 2 bước

**Feature Branch**: `107-admin-two-step`

**Issue**: [#107](https://github.com/tinhonline262/c19-dubbing/issues/107)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #107. Khi có tiền thật, mất tài khoản Google của một quản trị viên là mất cả hệ thống. Google cho ứng dụng biết người dùng có đăng nhập bằng xác minh 2 bước hay không, nhưng chỉ sau khi ứng dụng đã được Google xác minh, nên trước đây chưa làm được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bắt buộc quản trị viên đăng nhập bằng xác minh 2 bước (Priority: P1)

Là owner, tôi yên tâm là lộ một mật khẩu chưa đủ để ai vào được khu quản trị.

**Why this priority**: Khu quản trị sửa được credit, tức là sửa được tiền.

**Independent Test**: Máy chủ OpenID giả trả về các kiểu `amr` khác nhau.

**Acceptance Scenarios**:

1. **Given** quản trị viên đăng nhập bằng 2 bước, **When** mở khu quản trị, **Then** vào được.
2. **Given** quản trị viên chỉ dùng mật khẩu, **When** mở khu quản trị, **Then** bị từ chối kèm hướng dẫn, dashboard thường vẫn dùng được.
3. **Given** công tắc đang tắt, **When** mở khu quản trị, **Then** vào được như trước.

### Edge Cases

- Google không trả `amr` dù đã xin: coi như chưa đạt.
- Quản trị viên duy nhất bị chặn: tắt được công tắc trên server.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Khi công tắc bật, API quản trị MUST từ chối phiên không có `mfa`.
- **FR-002**: Thông báo từ chối MUST nói rõ phải làm gì tiếp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ca thử đủ bốn trường hợp: có `mfa`, không có, thiếu `amr`, công tắc tắt.

## Assumptions

- Ngoài phạm vi: không tự làm mã một lần hay gửi SMS.
- Ngoài phạm vi: không áp cho người dùng thường.
- Cần xong trước: #90 (Mở khu quản trị chỉ quản trị viên vào được, mọi thao tác đều ghi lại).
- Cần xong trước: #71 (Nghiệm thu luồng lồng tiếng trên production).
