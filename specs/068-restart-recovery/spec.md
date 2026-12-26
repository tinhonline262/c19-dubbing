# Feature Specification: Tiếp tục job đang chạy sau khi máy điều phối khởi động lại

**Feature Branch**: `068-restart-recovery`

**Issue**: [#68](https://github.com/tinhonline262/c19-dubbing/issues/68)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #68. Mỗi lần deploy là một lần khởi động lại. Hàng đợi việc nằm trong bộ nhớ nên sẽ mất, nhưng job, đoạn và câu đã lưu trong database. Khi khởi động, hệ thống dựng lại hàng đợi từ đó.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tiếp tục job đang chạy sau khi máy điều phối khởi động lại (Priority: P1)

Là người dùng, video của tôi vẫn xong dù hệ thống vừa được cập nhật.

**Why this priority**: Deploy thường xuyên không được làm hỏng việc của người dùng.

**Independent Test**: Dừng ứng dụng ở giữa từng bước rồi mở lại.

**Acceptance Scenarios**:

1. **Given** job đang chép lời, xong 3 trên 5 đoạn, **When** khởi động lại, **Then** chỉ 2 đoạn còn lại được làm, job tới `DONE`.
2. **Given** job đang dịch, đã lưu bản dịch của 5 trên 12 nhóm, **When** khởi động lại, **Then** chỉ dịch các câu còn thiếu rồi đi tiếp, nhóm đã đọc không đọc lại.
3. **Given** kết quả của lần giao trước khi khởi động lại, **When** gửi tới sau đó, **Then** bị từ chối.

### Edge Cases

- Khởi động lại hai lần liên tiếp.
- Tệp kết quả đã lưu nhưng trạng thái chưa kịp đổi: không làm lại bước đó.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST tự tiếp tục mọi job chưa xong khi khởi động.
- **FR-002**: Hệ thống MUST NOT làm lại phần đã lưu kết quả.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Dừng ở mỗi trong 5 bước rồi mở lại: job đều tới `DONE`.
- **SC-002**: Không job nào kẹt sau khi khởi động lại.

## Assumptions

- Ngoài phạm vi: không lưu hàng đợi vào database.
- Ngoài phạm vi: không hỗ trợ nhiều máy điều phối.
- Cần xong trước: #59 (Chạy một job từ đầu tới cuối bằng động cơ giả).
