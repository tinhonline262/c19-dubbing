# Feature Specification: Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống

**Feature Branch**: `095-admin-operations`

**Issue**: [#95](https://github.com/tinhonline262/c19-dubbing/issues/95)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #95. Khi người dùng báo "video của tôi đứng im", owner hiện chỉ có cách vào server đọc log. Trang này cho thấy job đang kẹt ở đâu, máy nào mất liên lạc và còn bao nhiêu chỗ trống, mà không lộ nội dung bài giảng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống (Priority: P1)

Là owner, tôi mở một trang và biết vì sao một video đứng im.

**Why this priority**: Không nhìn thấy hệ thống thì mọi sự cố đều phải đợi người dùng báo.

**Independent Test**: Chạy ở chế độ `dev` với động cơ giả, tắt một máy xử lý rồi xem trang đổi theo.

**Acceptance Scenarios**:

1. **Given** có hai máy xử lý, một máy vừa mất liên lạc, **When** mở trang máy xử lý, **Then** thấy máy đó mất kết nối từ lúc nào.
2. **Given** job kẹt đã 1 giờ, **When** quản trị viên hủy, **Then** job vào `FAILED` với mã `CANCELLED`, máy xử lý nhận việc khác.
3. **Given** job ở `DEGRADED`, **When** quản trị viên bấm dịch lại, **Then** job chạy tiếp từ bước dịch.
4. **Given** quản trị viên xem danh sách job, **When** đọc phản hồi của API, **Then** không có tên video, lời giảng hay đường tải tệp.

### Edge Cases

- Chưa có máy xử lý nào nối vào.
- Job vừa xong đúng lúc bấm hủy: nhận 409 `INVALID_STATE`.
- Hai máy xử lý đặt trùng tên.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: API quản trị MUST NOT trả tên video, nội dung bài giảng hay tệp.
- **FR-002**: Hủy và chạy lại job MUST ghi nhật ký thao tác.
- **FR-003**: Mỗi số liệu MUST là trạng thái lúc gọi, và trang MUST ghi giờ lấy.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trang tổng quan mở trong 1 giây khi có 1.000 job.
- **SC-002**: Biết được lý do một job hỏng mà không phải vào server.

## Assumptions

- Ngoài phạm vi: không cho quản trị viên mở video, phụ đề, lời giảng hay tên video của người dùng.
- Ngoài phạm vi: không vẽ biểu đồ lịch sử, không lưu số liệu theo thời gian.
- Ngoài phạm vi: không thêm Prometheus hay Grafana.
- Cần xong trước: #90 (Mở khu quản trị chỉ quản trị viên vào được, mọi thao tác đều ghi lại).
- Cần xong trước: #92 (Cho biết hệ thống còn nhận việc được hay không).
- Cần xong trước: #91 (Dừng dịch khi chạm trần chi phí LLM của tháng).
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
