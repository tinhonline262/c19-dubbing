# Feature Specification: Cài và chạy dự án bằng 5 lệnh trong README

**Feature Branch**: `036-five-command-setup`

**Issue**: [#36](https://github.com/tinhonline262/c19-dubbing/issues/36)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #36. Người mới phải tự cài đúng phiên bản Maven trước khi build. Plugin sinh mã gRPC sắp dùng đòi Maven 3.9.6 trở lên, trong khi nhiều máy còn bản 3.6. Maven Wrapper là một script nằm trong repo, tự tải đúng phiên bản nên máy chỉ cần có JDK.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cài và chạy dự án bằng 5 lệnh trong README (Priority: P1)

Là người mới, tôi clone repo về máy chỉ có JDK 21 và Node, làm theo README và thấy dự án chạy.

**Why this priority**: Mọi việc khác đều bắt đầu từ bước này.

**Independent Test**: Làm đúng README trong một container sạch chỉ có JDK 21 và git.

**Acceptance Scenarios**:

1. **Given** máy có JDK 21, chưa có Maven, **When** chạy các lệnh trong README, **Then** build đạt và `/actuator/health` trả 200.
2. **Given** máy có Maven 3.6 cài sẵn, **When** chạy `./mvnw -v`, **Then** in ra Maven 3.9.16.

### Edge Cases

- Windows không có bash: README ghi `mvnw.cmd`.
- Tệp `mvnw` mất quyền chạy sau khi clone: phải commit kèm quyền thực thi.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: README MUST liệt kê không quá 5 lệnh cho phần cài và chạy.
- **FR-002**: Dự án MUST build được mà không cần cài Maven trước.
- **FR-003**: CI MUST build bằng cùng phiên bản Maven với máy cá nhân.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trong container sạch, làm theo README thì build đạt và máy điều phối trả lời kiểm tra sức khỏe.
- **SC-002**: Phần cài và chạy trong README có không quá 5 lệnh.

## Assumptions

- Ngoài phạm vi: không nâng JDK: dự án dùng Java 21.
- Ngoài phạm vi: không đổi Dockerfile.
