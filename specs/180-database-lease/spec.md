# Feature Specification: Cho hai máy điều phối cùng giao việc mà không giao trùng

**Feature Branch**: `180-database-lease`

**Issue**: [#180](https://github.com/tinhonline262/c19-dubbing/issues/180)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #180. Hàng đợi việc nằm trong bộ nhớ của một máy điều phối, nên chỉ chạy được một máy và máy đó chết là cả hệ thống dừng. Đưa hàng đợi vào PostgreSQL thì nhiều máy cùng giao việc được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho hai máy điều phối cùng giao việc mà không giao trùng (Priority: P1)

Là owner, tôi nâng cấp một máy điều phối trong khi máy kia vẫn nhận việc.

**Why this priority**: Đây là điều kiện đầu tiên để bỏ điểm lỗi duy nhất.

**Independent Test**: Hai tiến trình tranh nhau 1.000 việc trên PostgreSQL thật.

**Acceptance Scenarios**:

1. **Given** hai máy điều phối, 1.000 việc, **When** 20 máy xử lý xin việc, **Then** mỗi việc được giao đúng một lần.
2. **Given** máy điều phối đang giữ một job bị tắt, **When** chờ hết hạn khóa, **Then** máy kia làm tiếp job đó.
3. **Given** kết quả muộn gửi tới máy kia, **When** nộp, **Then** bị từ chối vì sai lần giao.

### Edge Cases

- Đồng hồ hai máy lệch nhau: mọi hạn tính bằng giờ của database.
- Database chậm: xin việc có thời hạn, không treo máy xử lý.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi việc MUST được giao cho nhiều nhất một máy xử lý tại một thời điểm.
- **FR-002**: Hạn mượn MUST tính bằng đồng hồ của database.
- **FR-003**: Hai bản `TaskQueue` MUST qua cùng một bộ ca thử hợp đồng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Xin một việc khi có 10.000 việc chờ: dưới 20 ms.
- **SC-002**: Tranh 1.000 việc, lặp 20 lần: không lần nào giao trùng.

## Assumptions

- Ngoài phạm vi: không thêm message broker.
- Ngoài phạm vi: không đổi `.proto`: máy xử lý không cần biết có mấy máy điều phối.
- Cần xong trước: #109 (Chuyển database sang PostgreSQL, khôi phục được tới từng phút).
- Cần xong trước: #169 (Chia lượt để video dài không chặn video của người khác).
