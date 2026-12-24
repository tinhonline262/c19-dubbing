# Feature Specification: Báo tiến độ đúng dù job do máy điều phối khác làm

**Feature Branch**: `183-cross-node-events`

**Issue**: [#183](https://github.com/tinhonline262/c19-dubbing/issues/183)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #183. Trình duyệt nối SSE vào một máy điều phối, còn job có thể do máy kia xử lý. Không có kênh chung thì người dùng nhìn thanh tiến độ đứng yên.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Báo tiến độ đúng dù job do máy điều phối khác làm (Priority: P1)

Là người dùng, tôi thấy tiến độ chạy đều dù phía sau có mấy máy.

**Why this priority**: Thiếu nó thì chia tải làm giao diện đứng hình.

**Independent Test**: Hai tiến trình điều phối cùng một database trong ca thử.

**Acceptance Scenarios**:

1. **Given** trình duyệt nối máy 1, job chạy ở máy 2, **When** job đổi trạng thái, **Then** trình duyệt thấy trong 1 giây.
2. **Given** database khởi động lại, **When** chờ, **Then** tiến độ tiếp tục, không phải tải lại trang.

### Edge Cases

- Một nghìn thay đổi trong một giây: gộp lại, không nghẽn.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trạng thái hiển thị MUST lấy từ database, không lấy từ nội dung tin.
- **FR-002**: Mất tin MUST NOT làm giao diện sai quá 15 giây.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tiến độ tới trình duyệt trong 1 giây ở p95.

## Assumptions

- Ngoài phạm vi: không thêm Redis.
- Ngoài phạm vi: không gửi nội dung job trong tin.
- Cần xong trước: #109 (Chuyển database sang PostgreSQL, khôi phục được tới từng phút).
- Cần xong trước: #60 (Xem danh sách job và tiến độ theo thời gian thực qua API).
