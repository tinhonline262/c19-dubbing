# Feature Specification: Cho biết hệ thống còn nhận việc được hay không

**Feature Branch**: `092-system-status`

**Issue**: [#92](https://github.com/tinhonline262/c19-dubbing/issues/92)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #92. Máy điều phối vẫn trả lời bình thường ngay cả khi máy xử lý duy nhất đã tắt hoặc đĩa đã đầy, nên owner chỉ biết hỏng khi người dùng phàn nàn. Cần một địa chỉ cho biết hệ thống có thật sự làm việc được không, để dịch vụ theo dõi bên ngoài gọi vào và cảnh báo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho biết hệ thống còn nhận việc được hay không (Priority: P1)

Là owner, tôi biết hệ thống hỏng trước khi người dùng kịp hỏi.

**Why this priority**: Mời người thật vào dùng mà không biết lúc nào hỏng thì không giữ được họ.

**Independent Test**: Đồng hồ giả và các port giả: làm hỏng từng điều một.

**Acceptance Scenarios**:

1. **Given** mọi thứ bình thường, **When** gọi `GET /api/v1/status`, **Then** nhận 200 `UP`.
2. **Given** máy xử lý duy nhất tắt quá 2 phút, **When** gọi, **Then** nhận 503 `DOWN`.
3. **Given** bản sao lưu cuối đã 27 giờ, **When** gọi, **Then** nhận 503 `DOWN`.

### Edge Cases

- Vừa khởi động, máy xử lý chưa kịp nối: chờ 2 phút rồi mới tính là hỏng.
- Database treo: trả 503 trong 2 giây, không treo theo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi ngưỡng MUST đọc từ cấu hình.
- **FR-002**: Địa chỉ công khai MUST NOT cho biết lý do hay số liệu.
- **FR-003**: Kết quả MUST trả về trong 2 giây trong mọi trường hợp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Làm hỏng lần lượt từng điều trong năm điều: cả năm lần đều nhận 503.
- **SC-002**: Gọi 100 lần mỗi giây không làm API khác chậm đi.

## Assumptions

- Ngoài phạm vi: không gửi cảnh báo từ ứng dụng: máy chủ chết thì không gửi được gì.
- Ngoài phạm vi: không lộ số liệu nội bộ ở địa chỉ công khai: phần chi tiết thuộc #95.
- Cần xong trước: #61 (Cho máy xử lý xin việc và báo kết quả qua gRPC).
- Cần xong trước: #63 (Sao lưu database mỗi ngày và khôi phục được).
