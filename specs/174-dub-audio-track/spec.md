# Feature Specification: Phát riêng dải tiếng Anh, khớp trục thời gian với video gốc

**Feature Branch**: `174-dub-audio-track`

**Issue**: [#174](https://github.com/tinhonline262/c19-dubbing/issues/174)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #174. Tiện ích trình duyệt chỉ cần tiếng Anh để phát đè lên video đang mở, không cần tải lại cả hình. Dải tiếng phải dài đúng bằng video gốc, nếu không càng xem càng lệch.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Phát riêng dải tiếng Anh, khớp trục thời gian với video gốc (Priority: P1)

Là người viết tiện ích, tôi có một dải tiếng chỉ việc phát theo đồng hồ của video.

**Why this priority**: Mọi cách nghe tiếng Anh ngoài trang C19 đều cần dải tiếng này.

**Independent Test**: So độ dài và vị trí ba câu ngẫu nhiên với `dubbed.mp4`.

**Acceptance Scenarios**:

1. **Given** job đã xong, **When** tải dải tiếng, **Then** dài bằng video gốc, lệch dưới 20 ms.
2. **Given** câu bắt đầu ở phút 10, **When** nghe dải tiếng tại đó, **Then** trùng với `dubbed.mp4`.
3. **Given** job của người khác, **When** tải, **Then** 404.

### Edge Cases

- Video gốc có phần hình dài hơn phần tiếng: dải tiếng theo phần dài hơn.
- Job làm trước khi có tính năng này: tạo khi được hỏi lần đầu.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Dải tiếng MUST dài bằng video gốc, sai số tối đa 20 ms.
- **FR-002**: Quyền truy cập MUST giống hệt các tệp kết quả khác.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Video 15 phút: lệch ở cuối bài dưới 20 ms.

## Assumptions

- Ngoài phạm vi: không tạo thêm định dạng khác.
- Ngoài phạm vi: không làm tiện ích: việc đó bắt đầu ở #175.
- Cần xong trước: #141 (Phát được phần đã lồng xong khi job còn đang chạy).
- Cần xong trước: #140 (Tạo và thu hồi link chia sẻ chỉ xem).
