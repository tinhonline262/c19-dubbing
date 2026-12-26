# Feature Specification: Giữ tiếng gốc nhỏ bên dưới giọng tiếng Anh

**Feature Branch**: `146-original-audio-mix`

**Issue**: [#146](https://github.com/tinhonline262/c19-dubbing/issues/146)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #146. Bản lồng tiếng hiện thay hẳn tiếng gốc, nên mất cả tiếng gõ bảng, tiếng cười và giọng thật của người dạy. Bản demo trên trang giới thiệu vẫn giữ tiếng gốc ở mức 10% và người xem thấy tự nhiên hơn.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Giữ tiếng gốc nhỏ bên dưới giọng tiếng Anh (Priority: P1)

Là người xem, tôi vẫn nghe được không khí lớp học dưới giọng tiếng Anh.

**Why this priority**: Bản demo đã cho xem như vậy, bản thật nên làm được như vậy.

**Independent Test**: Đo mức âm của phần chỉ có tiếng gốc và phần có cả hai.

**Acceptance Scenarios**:

1. **Given** bật giữ tiếng gốc 10%, **When** xem kết quả, **Then** nghe rõ tiếng Anh, tiếng gốc nhỏ bên dưới.
2. **Given** để mặc định, **When** xem kết quả, **Then** giống hệt trước đây.
3. **Given** chỗ không ai nói, **When** nghe, **Then** vẫn có tiếng nền của lớp học.

### Edge Cases

- Video gốc không có dải tiếng ở một đoạn.
- Tiếng gốc quá to: không vỡ tiếng khi trộn.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mặc định MUST giữ cách làm hiện tại.
- **FR-002**: Bản trộn MUST NOT vượt mức âm tối đa.
- **FR-003**: Mốc thời gian từng câu MUST NOT đổi khi bật trộn.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đỉnh âm của bản trộn không quá −0,4 dB trên năm video mẫu.

## Assumptions

- Ngoài phạm vi: không tách nhạc nền hay lọc giọng gốc: cần mô hình nặng.
- Ngoài phạm vi: không đổi mặc định của người đang dùng.
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #45 (Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng).
- Cần xong trước: #141 (Phát được phần đã lồng xong khi job còn đang chạy).
