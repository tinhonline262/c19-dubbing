# Feature Specification: Ghi người chạy trong nhật ký AI bằng tên tài khoản GitHub

**Feature Branch**: `076-ai-log-github-user`

**Issue**: [#76](https://github.com/tinhonline262/c19-dubbing/issues/76)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #76. Cột "Người chạy" đang lấy tên trong cấu hình git, là tên mỗi người tự gõ nên không đối chiếu được với issue và PR. Owner muốn ghi bằng tên tài khoản GitHub.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ghi người chạy trong nhật ký AI bằng tên tài khoản GitHub (Priority: P1)

Là người viết báo cáo, tôi biết tài khoản GitHub nào đã làm từng task.

**Why this priority**: Tên tài khoản khớp với người được gán issue và người mở PR.

**Independent Test**: Ghi log trong repo tạm với từng cách cấu hình.

**Acceptance Scenarios**:

1. **Given** đã đặt `github.user`, **When** ghi log, **Then** `author` là tên đó.
2. **Given** chỉ có email noreply của GitHub, **When** ghi log, **Then** `author` là tên trong email.
3. **Given** không có thông tin nào và không có `gh`, **When** ghi log, **Then** bị từ chối, thông báo nêu lệnh cần chạy.

### Edge Cases

- `gh` có cài nhưng chưa đăng nhập.
- Log cũ ghi họ tên có dấu cách: CI báo sai dạng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi dòng log MUST có tên tài khoản GitHub hợp lệ.
- **FR-002**: Hệ thống MUST NOT ghi dòng log khi không biết tài khoản.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi dòng trong Excel có cột "Người chạy" là tên tài khoản GitHub.

## Assumptions

- Ngoài phạm vi: không thêm tham số để tự khai tên người khác.
- Ngoài phạm vi: không đổi trường nào khác của các dòng đã có.
- Cần xong trước: #72 (Ghi nhật ký AI cho từng task và xuất ra Excel sau mỗi lần merge).
