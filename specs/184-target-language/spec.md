# Feature Specification: Cho chọn ngôn ngữ đích khi tải video

**Feature Branch**: `184-target-language`

**Issue**: [#184](https://github.com/tinhonline262/c19-dubbing/issues/184)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #184. Mã ngôn ngữ đã đi xuyên suốt hệ thống từ đầu, nhưng giao diện, lời dặn cho LLM và tên tệp vẫn ngầm hiểu đích là tiếng Anh. Issue này bỏ mọi chỗ ngầm hiểu đó, dù chưa thêm ngôn ngữ nào.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho chọn ngôn ngữ đích khi tải video (Priority: P1)

Là giảng viên có sinh viên Nhật, tôi chọn được ngôn ngữ khi có giọng cho ngôn ngữ đó.

**Why this priority**: Sửa một lần thì mọi ngôn ngữ sau chỉ còn là cấu hình.

**Independent Test**: Chạy cả chuỗi bằng động cơ giả với ngôn ngữ giả.

**Acceptance Scenarios**:

1. **Given** có giọng của hai ngôn ngữ, **When** mở hộp tải lên, **Then** giọng được nhóm theo ngôn ngữ.
2. **Given** job tiếng Anh đã xong, **When** làm lại sang ngôn ngữ khác, **Then** không chép lời lại, có phụ đề đúng tên.
3. **Given** cấu hình thêm một ngôn ngữ giả, **When** chạy ca thử mở rộng, **Then** đạt mà không sửa mã Java.

### Edge Cases

- Ngôn ngữ viết từ phải sang trái: phụ đề và bảng lời hiện đúng chiều.
- Video cũ làm trước khi có tính năng này: vẫn mở được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mã MUST NOT so sánh mã ngôn ngữ để rẽ nhánh.
- **FR-002**: Mọi API cũ MUST giữ nguyên nghĩa.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ca thử mở rộng với ngôn ngữ giả đạt trong CI.

## Assumptions

- Ngoài phạm vi: không thêm ngôn ngữ nào ở issue này: việc đó bắt đầu ở #190.
- Ngoài phạm vi: không dịch giao diện web.
- Cần xong trước: #120 (Cho người dùng chọn giọng đọc khi tải video lên).
- Cần xong trước: #145 (Làm lại video với giọng khác mà không phải chép lời và dịch lại).
- Cần xong trước: #144 (Cho mỗi người một bảng thuật ngữ riêng khi dịch).
