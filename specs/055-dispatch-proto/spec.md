# Feature Specification: Sinh mã gRPC cho kênh phân việc

**Feature Branch**: `055-dispatch-proto`

**Issue**: [#55](https://github.com/tinhonline262/c19-dubbing/issues/55)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #55. Máy xử lý hỏi xin việc và báo kết quả cho máy điều phối qua gRPC. Tệp `.proto` là bản hợp đồng mô tả các lời gọi đó; từ nó sinh ra mã Java cho cả hai bên.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sinh mã gRPC cho kênh phân việc (Priority: P1)

Là người viết máy xử lý, tôi gọi được các hàm phân việc từ mã Java có kiểu rõ ràng.

**Why this priority**: Hai phía phải dùng chung một hợp đồng thì mới làm song song được.

**Independent Test**: Gọi `Register` qua máy chủ trong bộ nhớ và nhận lại phản hồi.

**Acceptance Scenarios**:

1. **Given** repo vừa clone, **When** build, **Then** mã Java được sinh ra, không cần cài `protoc`.
2. **Given** máy chủ thử trong bộ nhớ, **When** gọi `Register`, **Then** nhận lại `worker_id".

### Edge Cases

- Phản hồi `LeaseReply` không có việc: trường `task` phải phân biệt được có và không.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mã MUST được sinh tự động khi build, không commit mã sinh ra.
- **FR-002**: Module MUST dùng được mà không cần Spring.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Build từ máy sạch đạt mà không cài thêm công cụ.
- **SC-002**: `DispatchApiIsolationTest` vẫn đạt.

## Assumptions

- Ngoài phạm vi: không sửa nội dung `.proto`; muốn đổi thì bình luận trong issue.
- Ngoài phạm vi: không viết logic phân việc.
- Ngoài phạm vi: không để module này kéo theo Spring.
- Cần xong trước: #36 (Cài và chạy dự án bằng 5 lệnh trong README).
