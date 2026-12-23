# Feature Specification: Xem danh sách job và tiến độ theo thời gian thực qua API

**Feature Branch**: `060-job-api-sse`

**Issue**: [#60](https://github.com/tinhonline262/c19-dubbing/issues/60)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #60. Dashboard cần danh sách video của người đang đăng nhập và tiến độ tự cập nhật. Tiến độ đi qua SSE, một kết nối HTTP để máy chủ đẩy tin về trình duyệt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xem danh sách job và tiến độ theo thời gian thực qua API (Priority: P1)

Là giảng viên, tôi mở dashboard và thấy video của mình đang ở bước nào.

**Why this priority**: Không thấy tiến độ thì người dùng tưởng hệ thống treo.

**Independent Test**: Đổi trạng thái job trong ca thử và đọc luồng SSE.

**Acceptance Scenarios**:

1. **Given** người A có 3 job, người B có 1 job, **When** A xem danh sách, **Then** chỉ thấy 3 job của mình, mới nhất trước.
2. **Given** đang nghe tiến độ, **When** job xong thêm một đoạn, **Then** nhận tin trong 1 giây.
3. **Given** người B mở job của người A, **When** gọi API, **Then** nhận 404.

### Edge Cases

- Trình duyệt đóng đột ngột: máy chủ giải phóng kết nối.
- Job xong: gửi tin cuối rồi đóng luồng.
- Nối lại sau khi rớt mạng: nhận ngay trạng thái mới nhất.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: API MUST chỉ trả job của người đang đăng nhập.
- **FR-002**: Job của người khác MUST được trả lời như không tồn tại.
- **FR-003**: Lỗi MUST có dạng `{"error": "MÃ"}`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Thay đổi tới trình duyệt trong 1 giây.
- **SC-002**: 100 kết nối SSE cùng lúc không làm API khác chậm quá 200 ms.

## Assumptions

- Ngoài phạm vi: không làm giao diện.
- Ngoài phạm vi: không trả lời giảng trong các API này.
- Cần xong trước: #54 (Lưu job vào database để khởi động lại không mất).
- Cần xong trước: #33 (Đăng nhập bằng Google, chỉ cho email được mời).
