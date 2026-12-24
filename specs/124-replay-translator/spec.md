# Feature Specification: Ghi lại bản dịch để chạy lại mà không gọi Gemini

**Feature Branch**: `124-replay-translator`

**Issue**: [#124](https://github.com/tinhonline262/c19-dubbing/issues/124)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #124. Gemini mỗi lần dịch một khác, nên so hai lượt chạy thì không biết chênh lệch là do cách khớp thời gian hay do bản dịch. Bản demo và bài nộp cũng phải chạy được khi không có Internet và không có khóa. Cả ba việc cùng cần một thứ: dùng lại đúng bản dịch đã có.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ghi lại bản dịch để chạy lại mà không gọi Gemini (Priority: P1)

Là người đo, tôi chạy ba chế độ trên đúng một bản dịch.

**Why this priority**: Thiếu nó thì TN2 không so được, và bản demo phụ thuộc mạng của phòng.

**Independent Test**: Chạy hai lượt, lượt hai ngắt mạng; so phụ đề hai lượt.

**Acceptance Scenarios**:

1. **Given** tệp chưa có bản dịch của bài, **When** chạy lượt đầu, **Then** gọi Gemini và ghi lại.
2. **Given** đã ghi đủ, **When** chạy lượt hai khi không có mạng, **Then** xong, phụ đề giống hệt lượt đầu.
3. **Given** chế độ chỉ đọc, thiếu một câu, **When** chạy, **Then** job dừng ở `DEGRADED`, log nói rõ câu nào thiếu.

### Edge Cases

- Chế độ viết ngắn tắt rồi bật: bản dịch ban đầu vẫn giữ nguyên, chỉ thêm câu viết ngắn.
- Sửa lời dặn cho LLM: bản đã ghi vẫn được dùng, cho tới khi xóa tệp.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cùng một câu gốc MUST luôn cho cùng một bản dịch khi đã có trong tệp.
- **FR-002**: Chế độ chỉ đọc MUST NOT gọi ra ngoài.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Hai lượt chạy bài mẫu cho phụ đề tiếng Anh giống hệt từng ký tự.

## Assumptions

- Ngoài phạm vi: không dùng ở production: không phải bộ nhớ đệm cho người dùng.
- Ngoài phạm vi: không ghi lời của bài giảng thật vào repo.
- Cần xong trước: #118 (Viết ngắn lại câu dịch quá dài để lời khớp hình hơn).
- Cần xong trước: #44 (Tạo video bài giảng mẫu bằng giọng tổng hợp).
