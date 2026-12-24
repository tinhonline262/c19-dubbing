# Feature Specification: Chạy hai máy điều phối sau Nginx, tắt một máy không ai hay

**Feature Branch**: `186-two-coordinators`

**Issue**: [#186](https://github.com/tinhonline262/c19-dubbing/issues/186)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #186. Mọi trạng thái chung đã nằm ở PostgreSQL và S3. Giờ đặt hai máy điều phối sau một cổng vào, để nâng cấp hay hỏng một máy thì người dùng không nhận ra.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chạy hai máy điều phối sau Nginx, tắt một máy không ai hay (Priority: P1)

Là người dùng, tôi không biết là vừa có một máy chủ hỏng.

**Why this priority**: Bỏ được điểm lỗi duy nhất của thiết kế ban đầu.

**Independent Test**: Tắt máy giữa lúc tải lên, đang dịch và đang xem.

**Acceptance Scenarios**:

1. **Given** 20 job đang chạy, **When** tắt đột ngột một máy điều phối, **Then** mọi job vẫn xong, không đoạn nào trùng hay mất.
2. **Given** đang tải video, **When** máy đang nối bị tắt, **Then** tự nối sang máy kia và gửi tiếp.
3. **Given** deploy bản mới, **When** theo dõi, **Then** không yêu cầu nào nhận 5xx.

### Edge Cases

- Hai máy chạy hai phiên bản trong lúc deploy: database và hợp đồng phải chạy được với cả hai.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tắt một máy điều phối MUST NOT làm mất job, credit hay phiên đăng nhập.
- **FR-002**: Deploy MUST không có thời gian ngừng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Diễn tập ba lần, mỗi lần tắt ở một khâu khác nhau: 0 job mất.

## Assumptions

- Ngoài phạm vi: không dùng Kubernetes.
- Ngoài phạm vi: không bật khi còn thiếu một điều kiện trong `docs/operations.md`.
- Cần xong trước: #180 (Cho hai máy điều phối cùng giao việc mà không giao trùng).
- Cần xong trước: #183 (Báo tiến độ đúng dù job do máy điều phối khác làm).
- Cần xong trước: #181 (Gửi tiếp được video dở dù nối vào máy điều phối khác).
- Cần xong trước: #182 (Chạy việc theo lịch ở đúng một máy, danh sách máy xử lý dùng chung).
- Cần xong trước: #165 (Gom log về một chỗ và cảnh báo khi có chuyện).
