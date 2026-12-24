# Feature Specification: Gửi tiếp được video dở dù nối vào máy điều phối khác

**Feature Branch**: `181-shared-partial-uploads`

**Issue**: [#181](https://github.com/tinhonline262/c19-dubbing/issues/181)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #181. Tệp đang tải dở nằm trên đĩa của một máy điều phối. Khi có hai máy sau bộ chia tải, lần gửi kế tiếp có thể tới máy kia và phải làm lại từ đầu, trái với lời hứa gửi tiếp khi đứt mạng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gửi tiếp được video dở dù nối vào máy điều phối khác (Priority: P1)

Là người dùng, tôi gửi tiếp được video dù một máy chủ vừa bị thay.

**Why this priority**: Đây là điều kiện để hai máy điều phối chạy song song mà không mất gì.

**Independent Test**: Gửi nửa tệp qua máy 1, nửa còn lại qua máy 2.

**Acceptance Scenarios**:

1. **Given** đang gửi qua máy 1 ở 50%, **When** máy 1 tắt, nối vào máy 2, **Then** gửi tiếp từ chỗ đã xác nhận.
2. **Given** hai kết nối cùng gửi một phần, **When** xử lý, **Then** chỉ một bên được ghi, SHA-256 đúng.
3. **Given** bỏ dở, **When** sau 24 giờ, **Then** không còn mảnh nào trong kho.

### Edge Cases

- Xác nhận cho bên gửi LDTP trước khi đủ 5 MiB: phải ghi chỗ bền khác, không được chỉ nằm trong bộ nhớ.
- Kho cloud lỗi tạm thời: thử lại, không báo hỏng ngay.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Phần đã xác nhận MUST không mất khi một máy điều phối chết.
- **FR-002**: Gửi lại qua LDTP MUST NOT vượt 2 MiB như cũ.
- **FR-003**: SHA-256 của cả tệp MUST được kiểm trước khi tạo job.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đổi máy ở 25%, 50%, 90%: cả ba lần đều xong, đúng SHA-256.

## Assumptions

- Ngoài phạm vi: không dựa vào việc buộc người dùng quay lại đúng máy cũ.
- Ngoài phạm vi: không cho trình duyệt gửi thẳng vào kho.
- Cần xong trước: #164 (Chuyển kho tệp sang S3 trên cloud, quay lui được).
- Cần xong trước: #109 (Chuyển database sang PostgreSQL, khôi phục được tới từng phút).
- Cần xong trước: #153 (Nhận video người dùng gửi qua LDTP bằng khóa API).
