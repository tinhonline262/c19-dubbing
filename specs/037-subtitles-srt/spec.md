# Feature Specification: Xuất phụ đề tiếng Việt và tiếng Anh dạng SRT

**Feature Branch**: `037-subtitles-srt`

**Issue**: [#37](https://github.com/tinhonline262/c19-dubbing/issues/37)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #37. Người dùng nhận video kèm hai tệp phụ đề. SRT là dạng văn bản mà mọi trình phát đọc được: số thứ tự, mốc thời gian, rồi lời.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xuất phụ đề tiếng Việt và tiếng Anh dạng SRT (Priority: P1)

Là giảng viên, tôi tải phụ đề và mở được trong trình phát bất kỳ.

**Why this priority**: Phụ đề là kết quả dùng được ngay cả khi bước đọc tiếng Anh hỏng.

**Independent Test**: So chuỗi xuất ra với mẫu có sẵn.

**Acceptance Scenarios**:

1. **Given** một câu bắt đầu ở 3.661.042 ms, **When** xuất SRT, **Then** mốc ghi là `01:01:01,042`.
2. **Given** danh sách có hai câu, **When** xuất SRT, **Then** hai khối đánh số 1 và 2, cách nhau một dòng trống.

### Edge Cases

- Lời có xuống dòng hoặc chuỗi `-->`: không được làm hỏng cấu trúc tệp.
- Danh sách rỗng: trả về chuỗi rỗng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tệp xuất ra MUST đúng định dạng SRT với mã UTF-8.
- **FR-002**: Lời có ký tự lạ MUST NOT tạo thêm khối phụ đề.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ca thử chuyển từ TypeScript cho đúng cùng chuỗi.
- **SC-002**: FFmpeg đọc được tệp SRT xuất ra mà không cảnh báo.

## Assumptions

- Ngoài phạm vi: không ghi tệp ra đĩa: lớp này chỉ trả về chuỗi.
- Ngoài phạm vi: không làm WebVTT.
