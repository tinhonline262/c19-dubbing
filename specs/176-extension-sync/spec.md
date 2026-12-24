# Feature Specification: Giữ tiếng Anh khớp hình khi tua, dừng và đổi tốc độ

**Feature Branch**: `176-extension-sync`

**Issue**: [#176](https://github.com/tinhonline262/c19-dubbing/issues/176)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #176. Hai trình phát chạy bằng hai đồng hồ nên lệch dần, và mỗi lần tua là lệch hẳn. Thẻ video là đồng hồ duy nhất; dải tiếng phải bám theo nó mà người nghe không nhận ra.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Giữ tiếng Anh khớp hình khi tua, dừng và đổi tốc độ (Priority: P1)

Là người xem, tôi tua thoải mái mà tiếng vẫn khớp.

**Why this priority**: Lệch tiếng là lý do người ta gỡ tiện ích.

**Independent Test**: Playwright trên trang giả lập: tua 20 lần, đổi tốc độ, để chạy 30 phút.

**Acceptance Scenarios**:

1. **Given** tua 20 lần liên tiếp, **When** nghe, **Then** không có hai tiếng đè nhau.
2. **Given** xem ở tốc độ 1,5 lần, **When** nghe 5 phút, **Then** p95 độ lệch dưới 200 ms.
3. **Given** dừng 2 phút rồi phát tiếp, **When** nghe, **Then** tiếng Anh tiếp đúng chỗ.

### Edge Cases

- Tab bị đưa xuống nền: Chrome giảm nhịp hẹn giờ, khi quay lại phải bắt kịp.
- Mạng chậm khi tua xa: báo đang tải, không phát tiếng cũ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tin cũ từ trước lần tua MUST bị bỏ.
- **FR-002**: Độ lệch MUST đo được từ ca thử, không chỉ bằng tai.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Video 30 phút: p95 độ lệch dưới 200 ms.
- **SC-002**: Tua 20 lần liên tiếp: không lần nào có tiếng đè.

## Assumptions

- Ngoài phạm vi: không đọc lại giọng theo tốc độ xem: thẻ audio tự giữ cao độ.
- Ngoài phạm vi: không dùng Web Audio cho video gốc: khác nguồn thì mất tiếng.
- Cần xong trước: #175 (Tiện ích Chrome phát tiếng Anh trên trang xem của C19).
