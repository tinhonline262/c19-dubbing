# Feature Specification: Gom log về một chỗ và cảnh báo khi có chuyện

**Feature Branch**: `165-central-logs-alerts`

**Issue**: [#165](https://github.com/tinhonline262/c19-dubbing/issues/165)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #165. Hiện muốn biết chuyện gì xảy ra với một job thì phải vào từng máy đọc log. Khi có khách trả tiền, owner cần tra được trong một phút và được báo trước khi khách phàn nàn.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gom log về một chỗ và cảnh báo khi có chuyện (Priority: P1)

Là owner, tôi tra được một job hỏng trong một phút mà không phải vào server.

**Why this priority**: Có tiền của khách thì không thể đợi họ báo mới biết là hỏng.

**Independent Test**: Cố tình làm hỏng một job và một webhook trên staging.

**Acceptance Scenarios**:

1. **Given** một job hỏng, **When** tìm theo mã job, **Then** thấy đủ các bước trên mọi máy.
2. **Given** webhook Paddle trả lỗi ba lần, **When** chờ, **Then** có cảnh báo trong 5 phút.
3. **Given** Loki ngừng chạy, **When** dùng hệ thống, **Then** ứng dụng không bị ảnh hưởng.

### Edge Cases

- Log tăng đột biến: có trần dung lượng, log cũ bị xóa trước.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Log MUST NOT chứa lời giảng, khóa, email hay mã chia sẻ.
- **FR-002**: Log MUST giữ tối đa 14 ngày.
- **FR-003**: Trang Grafana MUST NOT mở ra Internet.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tra một job theo mã trong 1 phút.
- **SC-002**: Cả năm cảnh báo đã thử và tới được owner.

## Assumptions

- Ngoài phạm vi: không đưa `jobId` hay email làm nhãn.
- Ngoài phạm vi: không thêm Prometheus ở issue này.
- Ngoài phạm vi: phần cài trên server do owner làm.
- Cần xong trước: #21 (Bật tự động đưa bản mới lên staging).
- Cần xong trước: #92 (Cho biết hệ thống còn nhận việc được hay không).
- Cần xong trước: #101 (Cộng credit đúng một lần khi Paddle báo đã thanh toán).
