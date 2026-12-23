# Feature Specification: Tạo video bài giảng mẫu bằng giọng tổng hợp

**Feature Branch**: `044-sample-lecture`

**Issue**: [#44](https://github.com/tinhonline262/c19-dubbing/issues/44)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #44. Muốn thử chép lời, dịch và ghép thì cần video tiếng Việt, nhưng repo không được chứa video thật hay giọng người thật. Một script tạo video từ văn bản bằng giọng máy cho mọi người cùng một bộ mẫu.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tạo video bài giảng mẫu bằng giọng tổng hợp (Priority: P1)

Là người viết mã, tôi chạy một script và có ngay video để thử.

**Why this priority**: Mọi phần xử lý video đều cần đầu vào giống nhau để so kết quả.

**Independent Test**: Chạy script trên máy sạch rồi kiểm độ dài từng tệp bằng ffprobe.

**Acceptance Scenarios**:

1. **Given** máy có Python 3 và FFmpeg, **When** chạy script, **Then** có đủ năm video và lời gốc.
2. **Given** đã chạy một lần, **When** chạy lại, **Then** không tải lại giọng đọc và kết quả như cũ.

### Edge Cases

- Mất mạng khi tải giọng đọc: báo lỗi rõ, không để lại tệp dở.
- Đường dẫn có dấu cách.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Script MUST tạo được video có tiếng Việt, video không có tiếng, video toàn im lặng và một tệp hỏng.
- **FR-002**: Video 5 phút MUST có khoảng lặng giữa các câu như người giảng thật.
- **FR-003**: Script MUST NOT để lại tệp nào mà git nhìn thấy.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tạo đủ bộ mẫu trong 5 phút trên laptop thường.
- **SC-002**: `lecture-5m.mp4` dài từ 4 phút 30 giây tới 5 phút 30 giây.

## Assumptions

- Ngoài phạm vi: không commit video hay âm thanh: thêm `samples/` vào `.gitignore`.
- Ngoài phạm vi: không dùng giọng hay hình của người thật.
