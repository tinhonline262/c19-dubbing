# Feature Specification: Chứng minh người này không xem được dữ liệu của người khác

**Feature Branch**: `070-tenant-isolation`

**Issue**: [#70](https://github.com/tinhonline262/c19-dubbing/issues/70)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #70. Bài giảng nội bộ của người này không được lọt sang người khác. Từng API đã có kiểm tra riêng; issue này thêm một bộ ca thử quét toàn bộ, để API mới quên kiểm tra thì CI báo ngay.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chứng minh người này không xem được dữ liệu của người khác (Priority: P1)

Là giảng viên, tôi yên tâm không ai khác xem được bài giảng của mình.

**Why this priority**: Lộ dữ liệu là lỗi nặng nhất có thể xảy ra ở production.

**Independent Test**: Chính bộ ca thử này.

**Acceptance Scenarios**:

1. **Given** người A có một job và một lần tải dở, **When** người B gọi mọi API bằng mã của A, **Then** luôn nhận 404, dữ liệu của A không đổi.
2. **Given** thêm một API mới mà quên khai, **When** chạy CI, **Then** ca thử thất bại và nêu tên API đó.
3. **Given** chưa đăng nhập, **When** gọi mọi API, **Then** luôn nhận 401.

### Edge Cases

- Mã không tồn tại và mã của người khác phải cho cùng một phản hồi.
- Luồng SSE mở trước khi phiên bị thu hồi.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi API có mã định danh MUST nằm trong bộ ca thử.
- **FR-002**: Phản hồi MUST NOT cho biết dữ liệu của người khác có tồn tại hay không.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% đường dẫn dưới `/api/v1/` có trong bảng kiểm.
- **SC-002**: Bộ ca thử chạy xong trong 30 giây.

## Assumptions

- Ngoài phạm vi: không thêm vai trò quản trị.
- Ngoài phạm vi: nếu tìm thấy lỗ hổng: báo riêng theo `SECURITY.md`, không ghi vào issue hay PR công khai.
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
- Cần xong trước: #60 (Xem danh sách job và tiến độ theo thời gian thực qua API).
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
