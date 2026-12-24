# Feature Specification: Sửa bản dịch rồi chỉ đọc lại đoạn có câu vừa sửa

**Feature Branch**: `139-utterance-edit`

**Issue**: [#139](https://github.com/tinhonline262/c19-dubbing/issues/139)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #139. Máy dịch sai một câu thì cả video coi như hỏng, trong khi làm lại cả video mất vài phút và tốn thêm credit. Người dùng cần sửa đúng câu đó và có bản mới trong một phút.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sửa bản dịch rồi chỉ đọc lại đoạn có câu vừa sửa (Priority: P1)

Là giảng viên, tôi sửa một câu dịch sai và có bản mới trong một phút.

**Why this priority**: Đây là cổng của Phase 3, và là lý do người dùng tin được kết quả của máy.

**Independent Test**: Động cơ giả đếm số đoạn được đọc lại; thử tay với video mẫu 5 phút.

**Acceptance Scenarios**:

1. **Given** video 5 phút đã xong, **When** sửa một câu, **Then** có bản mới trong 1 phút, chỉ một đoạn được đọc lại.
2. **Given** đang có bản mới dở dang, **When** mở video, **Then** vẫn xem được bản cũ.
3. **Given** đọc lại bị hỏng, **When** chờ, **Then** giữ bản cũ, câu vừa sửa được báo lỗi.
4. **Given** khôi phục bản máy dịch, **When** gửi lại đúng câu cũ, **Then** `isEdited` trở về false.

### Edge Cases

- Câu sửa dài hơn chỗ trống: vẫn nhận, đọc nhanh tối đa 1,25 lần và báo độ lệch mới.
- Xóa hết chữ của một câu: câu đó im lặng.
- Sửa tiếp khi đang `REVISING`: 409 `INVALID_STATE`.
- Kết quả của lần sửa cũ tới trễ: bị bỏ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Chỉ chủ của job MUST sửa được lời.
- **FR-002**: Bản đang có MUST xem và tải được trong suốt lúc sửa.
- **FR-003**: Job đang sửa mà bị xóa, bị hủy hay đọc lại hỏng MUST NOT được hoàn credit, và MUST NOT vào `FAILED`.
- **FR-004**: Câu người dùng đã sửa MUST NOT bị bước viết ngắn tự động đổi lại.
- **FR-005**: Câu sửa MUST được kiểm độ dài và ký tự như phản hồi của LLM, và MUST NOT vào log.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Sửa một câu của video 5 phút: có bản mới trong 1 phút với một máy xử lý.
- **SC-002**: Sửa ba câu ở ba đoạn khác nhau: đúng ba đoạn được đọc lại.

## Assumptions

- Ngoài phạm vi: không làm giao diện: việc đó thuộc #142.
- Ngoài phạm vi: không cho sửa lời tiếng Việt: việc đó thuộc #148.
- Ngoài phạm vi: không cho sửa mốc thời gian của câu.
- Ngoài phạm vi: không trừ thêm credit.
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #118 (Viết ngắn lại câu dịch quá dài để lời khớp hình hơn).
- Cần xong trước: #95 (Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống).
