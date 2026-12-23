# Feature Specification: Tách video thành các đoạn tiếng, từ chối tệp hỏng

**Feature Branch**: `043-split-video`

**Issue**: [#43](https://github.com/tinhonline262/c19-dubbing/issues/43)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #43. Để nhiều máy chép lời cùng lúc, hệ thống cắt tiếng của video thành các đoạn khoảng 30 giây, cắt ở chỗ im lặng để không đứt câu. Tệp do người dùng gửi lên có thể hỏng hoặc cố ý gây hại, nên phải kiểm trước khi xử lý.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tách video thành các đoạn tiếng, từ chối tệp hỏng (Priority: P1)

Là người dùng, tôi tải tệp nào lên cũng nhận được kết quả hoặc lý do bị từ chối.

**Why this priority**: Đây là chỗ duy nhất chạm vào tệp lạ, nên phải chặn từ đầu.

**Independent Test**: Tự sinh video ngắn bằng FFmpeg trong ca thử rồi tách.

**Acceptance Scenarios**:

1. **Given** video 95 giây có khoảng lặng, **When** tách, **Then** có 3 hoặc 4 đoạn, tổng độ dài bằng video.
2. **Given** tệp văn bản đổi đuôi thành `.mp4`, **When** tách, **Then** bị từ chối với mã "không phải video".
3. **Given** video không có đường tiếng, **When** tách, **Then** bị từ chối với mã "không có tiếng".

### Edge Cases

- Video 60 giây không có chỗ im lặng nào: cắt cứng ở mức tối đa.
- Tên tệp có dấu cách, dấu nháy hoặc bắt đầu bằng dấu gạch ngang.
- FFmpeg treo: bị dừng khi quá thời hạn và không để lại tiến trình.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST kiểm tệp trước khi xử lý.
- **FR-002**: Hệ thống MUST cắt ở chỗ im lặng khi có.
- **FR-003**: Hệ thống MUST NOT đọc tệp hay địa chỉ mạng nào khác ngoài tệp được giao.
- **FR-004**: Giới hạn độ dài và thời hạn MUST đọc từ cấu hình.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tổng độ dài các đoạn lệch không quá 50 ms so với tiếng của video.
- **SC-002**: Video 5 phút tách xong trong 15 giây trên laptop thường.
- **SC-003**: Sau ca thử quá giờ không còn tiến trình FFmpeg nào.

## Assumptions

- Ngoài phạm vi: không nối với máy điều phối.
- Ngoài phạm vi: không dùng shell để gọi FFmpeg.
- Ngoài phạm vi: không chép lời.
