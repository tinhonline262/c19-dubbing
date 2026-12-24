# Feature Specification: Viết cách xử lý sự cố và trả lời khách

**Feature Branch**: `173-incident-runbook`

**Issue**: [#173](https://github.com/tinhonline262/c19-dubbing/issues/173)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #173. Sự cố thường xảy ra lúc không ai rảnh để suy nghĩ. Các bước viết sẵn giúp bất kỳ ai trong nhóm xử lý được, và giúp trả lời khách giống nhau.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Viết cách xử lý sự cố và trả lời khách (Priority: P1)

Là người trực, tôi làm theo từng bước mà không phải gọi owner lúc nửa đêm.

**Why this priority**: Khách trả tiền chờ câu trả lời, không chờ mình tìm hiểu.

**Independent Test**: Diễn tập ba sự cố trên staging, người làm không phải người viết.

**Acceptance Scenarios**:

1. **Given** tắt máy xử lý trên staging, **When** người trực làm theo tài liệu, **Then** chạy lại được trong 15 phút.
2. **Given** khách hỏi chưa có credit, **When** dùng mẫu trả lời, **Then** trả lời được trong 5 phút.

### Edge Cases

- Sự cố không có trong tài liệu: có mục nói gọi ai và ghi lại gì.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi cảnh báo ở #165 MUST có mục tương ứng.
- **FR-002**: Tài liệu MUST NOT chứa thông tin bí mật của server.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ba lần diễn tập đều xử lý xong mà không hỏi người viết.

## Assumptions

- Ngoài phạm vi: không ghi địa chỉ, tên máy hay đường dẫn khóa.
- Ngoài phạm vi: không hứa mức trả lời mà nhóm không giữ được.
- Cần xong trước: #165 (Gom log về một chỗ và cảnh báo khi có chuyện).
- Cần xong trước: #102 (Cho quản trị viên xem đơn mua và hỏi lại Paddle).
- Cần xong trước: #95 (Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống).
