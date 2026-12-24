# Feature Specification: Đo mất một máy giữa chừng thì bao lâu làm tiếp (TN4)

**Feature Branch**: `131-tn4-failover`

**Issue**: [#131](https://github.com/tinhonline262/c19-dubbing/issues/131)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #131. Hệ thống hứa rằng tắt một máy xử lý không làm mất video. Thí nghiệm này tắt máy thật giữa lúc đang làm và đo bao lâu thì việc được máy khác nhận.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo mất một máy giữa chừng thì bao lâu làm tiếp (TN4) (Priority: P1)

Là giảng viên chấm, tôi thấy tắt một máy mà video vẫn xong.

**Why this priority**: Chịu lỗi là một trong năm chức năng chính của đề tài.

**Independent Test**: So số đoạn trong kết quả với số đoạn đã tách.

**Acceptance Scenarios**:

1. **Given** 3 máy đang chép lời, **When** tắt một máy, **Then** đoạn dở được giao lại trong 40 giây.
2. **Given** 3 máy đang đọc, **When** rút dây mạng một máy, **Then** job vẫn xong, đủ đoạn.
3. **Given** máy cũ nối lại và nộp kết quả muộn, **When** xem kết quả, **Then** bản muộn bị từ chối.

### Edge Cases

- Máy bị tắt đúng lúc vừa nộp xong: không phải giao lại, ghi rõ và làm lại lượt đó.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng CSV MUST có mã commit, cấu hình máy và kiểu mạng.
- **FR-002**: Mỗi cấu hình MUST chạy đủ 3 lần và lấy trung vị.
- **FR-003**: Lượt hỏng MUST được giữ trong CSV kèm lý do.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Giao lại trong 40 giây ở mọi lượt.
- **SC-002**: Số đoạn mất bằng 0.

## Assumptions

- Ngoài phạm vi: không tắt máy điều phối: đó là giới hạn đã biết của thiết kế.
- Cần xong trước: #126 (Chuẩn bị phòng đo: bốn laptop, mạng dây, tốc độ riêng từng máy).
- Không bắt đầu trước ngày 01/02/2027.
