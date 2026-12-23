# Feature Specification: Giao lại việc khi máy xử lý mất liên lạc

**Feature Branch**: `032-task-lease-queue`

**Issue**: [#32](https://github.com/tinhonline262/c19-dubbing/issues/32)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #32. Mỗi việc (tách, chép lời, đọc, ghép) được cho một máy xử lý mượn trong 30 giây; máy phải gia hạn mỗi 10 giây. Máy tắt thì không gia hạn được, việc quay lại hàng đợi cho máy khác. Nhờ vậy mất một máy không mất video.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Giao lại việc khi máy xử lý mất liên lạc (Priority: P1)

Là người dùng, video của tôi vẫn xong dù một máy xử lý tắt giữa chừng.

**Why this priority**: Đây là lõi chịu lỗi của hệ thống.

**Independent Test**: Ca thử thuần Java với đồng hồ giả.

**Acceptance Scenarios**:

1. **Given** việc đang được máy A mượn, **When** quá 30 giây không gia hạn, **Then** máy B mượn được, `attempt` là 2.
2. **Given** máy A trả kết quả sau khi việc đã giao cho máy B, **When** hoàn thành với `attempt` 1, **Then** bị từ chối, kết quả của máy B được giữ.
3. **Given** việc lỗi lần thứ 3, **When** báo lỗi, **Then** việc chuyển sang hỏng kèm lý do, không giao lại.

### Edge Cases

- Gia hạn đúng thời điểm hết hạn.
- Không máy nào có khả năng phù hợp: việc nằm chờ, tra được đã chờ bao lâu.
- Hai máy xin việc cùng lúc: mỗi việc chỉ giao cho một máy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Một việc MUST chỉ có một người giữ tại một thời điểm.
- **FR-002**: Kết quả của lần giao cũ MUST bị từ chối.
- **FR-003**: Thời hạn và số lần thử MUST đọc từ cấu hình.
- **FR-004**: Máy MUST chỉ nhận việc nằm trong khả năng đã khai.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 10 luồng tranh 1.000 việc: mỗi việc được giao đúng một lần.
- **SC-002**: Việc của máy đã tắt được giao lại trong tối đa 35 giây theo đồng hồ giả.

## Assumptions

- Ngoài phạm vi: không dùng gRPC hay cơ sở dữ liệu.
- Ngoài phạm vi: không tạo luồng nền: nơi gọi sẽ gọi hàm thu hồi theo nhịp.
- Ngoài phạm vi: không gọi `Thread.sleep` trong ca thử; dùng `java.time.Clock` giả.
