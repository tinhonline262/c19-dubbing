# Feature Specification: Cho người dùng chọn giọng đọc khi tải video lên

**Feature Branch**: `120-voice-choice`

**Issue**: [#120](https://github.com/tinhonline262/c19-dubbing/issues/120)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #120. Có hai giọng thì người dùng phải được chọn: giọng thường xong nhanh, giọng Kokoro nghe hay hơn nhưng lâu hơn. Danh sách phải lấy từ máy chủ, vì giọng nào đọc được còn tùy máy nào đang nối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho người dùng chọn giọng đọc khi tải video lên (Priority: P1)

Là giảng viên, tôi nghe thử hai giọng rồi chọn giọng hợp với bài của mình.

**Why this priority**: Thêm giọng mà người dùng không chọn được thì coi như chưa có.

**Independent Test**: Bật tắt máy xử lý có Kokoro và xem danh sách đổi theo.

**Acceptance Scenarios**:

1. **Given** có máy đọc được cả hai giọng, **When** mở hộp tải lên, **Then** thấy hai giọng, nghe thử được từng giọng.
2. **Given** máy duy nhất có Kokoro vừa tắt, **When** mở hộp tải lên, **Then** chỉ còn giọng thường.
3. **Given** chọn Kokoro rồi tải lên, **When** job xong, **Then** giọng đọc là Kokoro, phụ đề vẫn đúng.

### Edge Cases

- Giọng bị gỡ khi job còn đang chờ.
- Gửi mã giọng lạ: 400 `INVALID_REQUEST`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Danh sách giọng MUST lấy từ máy chủ, không viết cứng ở web.
- **FR-002**: Giọng không có máy nào đọc được MUST NOT chọn được.
- **FR-003**: Bỏ trống thì MUST dùng giọng mặc định trong cấu hình.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Thêm một giọng vào `languages.yml` thì web hiện giọng đó mà không phải build lại.

## Assumptions

- Ngoài phạm vi: không cho đổi giọng của job đang chạy.
- Ngoài phạm vi: không tính credit khác nhau theo giọng: 1 credit vẫn là 1 phút.
- Ngoài phạm vi: không làm chọn ngôn ngữ: việc đó thuộc #184.
- Cần xong trước: #115 (Thêm giọng Kokoro nghe tự nhiên hơn).
- Cần xong trước: #45 (Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng).
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
