# Feature Specification: Tính chỗ trống, tốc độ đọc và độ lệch cho từng câu

**Feature Branch**: `035-utterance-timing`

**Issue**: [#35](https://github.com/tinhonline262/c19-dubbing/issues/35)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #35. Câu tiếng Anh thường dài hơn câu tiếng Việt nên có thể không vừa khoảng thời gian của câu gốc. Hệ thống phải tính mỗi câu có bao nhiêu chỗ, cần đọc nhanh bao nhiêu và bắt đầu lệch bao nhiêu so với hình. Độ lệch này là số liệu trọng tâm của đề tài.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tính chỗ trống, tốc độ đọc và độ lệch cho từng câu (Priority: P1)

Là người xem, tôi nghe câu tiếng Anh bắt đầu gần đúng lúc giảng viên nói câu đó.

**Why this priority**: Lời lệch hình là lỗi người xem nhận ra đầu tiên.

**Independent Test**: Chạy ca thử thuần Java, không cần mạng hay mô hình.

**Acceptance Scenarios**:

1. **Given** câu ngắn hơn chỗ trống, **When** xếp vào trục thời gian, **Then** giữ tốc độ gốc và không lệch.
2. **Given** câu dài hơn chỗ trống, **When** xếp vào trục thời gian, **Then** tăng tốc tối đa 1,25 lần rồi đẩy câu sau.
3. **Given** sau câu tràn có khoảng im lặng, **When** xếp câu kế tiếp, **Then** độ lệch trở về 0.

### Edge Cases

- Hai câu có cùng mốc bắt đầu: chỗ trống không dương, không được chia cho 0.
- Tốc độ tối đa bằng 1: mọi câu giữ nguyên độ dài, câu tràn đẩy lùi câu sau.
- Câu cuối cùng: chỗ trống tính tới hết video.
- Danh sách rỗng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST ghi độ lệch cho mọi câu.
- **FR-002**: Hệ thống MUST NOT tăng tốc quá mức cấu hình.
- **FR-003**: Hai câu tiếng Anh MUST NOT chồng lên nhau.

### Key Entities

- **Câu đã xếp**: mã câu, mốc gốc, tốc độ, mốc bắt đầu và kết thúc tiếng Anh, độ lệch.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ba ca thử chuyển từ TypeScript cho đúng cùng số liệu.
- **SC-002**: Không có hai câu chồng nhau trong một danh sách 1.000 câu sinh ngẫu nhiên.

## Assumptions

- Ngoài phạm vi: không gọi FFmpeg hay mô hình giọng đọc.
- Ngoài phạm vi: không xin LLM viết ngắn lại câu dài: việc đó thuộc #118.
