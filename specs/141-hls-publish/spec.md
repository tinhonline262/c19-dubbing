# Feature Specification: Phát được phần đã lồng xong khi job còn đang chạy

**Feature Branch**: `141-hls-publish`

**Issue**: [#141](https://github.com/tinhonline262/c19-dubbing/issues/141)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #141. Video 15 phút với giọng Kokoro mất nhiều phút mới xong, và người dùng ngồi chờ mà không nghe được gì. Đoạn đầu thật ra xong rất sớm. HLS cho phép phát phần đã có trong khi phần sau còn đang làm.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Phát được phần đã lồng xong khi job còn đang chạy (Priority: P1)

Là giảng viên, tôi nghe thử được đoạn đầu trong lúc phần còn lại đang chạy.

**Why this priority**: Rút ngắn thời gian chờ mà người dùng cảm nhận được, không cần thêm máy.

**Independent Test**: Cho các nhóm xong lệch thứ tự và kiểm danh sách phát chỉ dài ra đúng thứ tự.

**Acceptance Scenarios**:

1. **Given** nhóm 1 đã đọc xong, nhóm 2 chưa, **When** mở danh sách phát, **Then** có đúng phần của nhóm 1.
2. **Given** nhóm 3 xong trước nhóm 2, **When** mở danh sách phát, **Then** chưa có nhóm 3.
3. **Given** job xong, **When** mở danh sách phát, **Then** có đủ bài và dấu kết thúc.
4. **Given** job bị xóa giữa chừng, **When** mở mảnh bất kỳ, **Then** 404.

### Edge Cases

- Câu cuối của nhóm tràn sang nhóm sau: chỉ phát tới chỗ chắc chắn không đổi nữa.
- Hình gốc HEVC: chép nguyên với thẻ `hvc1`. Bộ mã không đưa vào HLS được: bỏ tính năng này cho video đó và nói rõ, không mã hóa lại.
- Chuỗi mảnh tiếng hỏng giữa chừng: ghép lại từ các WAV như cũ.
- Đoạn đầu dài quá 10 giây mới có câu nói.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Danh sách phát MUST chỉ dài ra, và theo đúng thứ tự thời gian.
- **FR-002**: Mảnh đã công bố MUST NOT đổi nội dung.
- **FR-003**: Chỉ chủ của job MUST mở được danh sách phát và các mảnh; người có link chia sẻ thì để #174.
- **FR-004**: Lệch giữa hình và tiếng MUST NOT tăng dần theo độ dài video.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Video 5 phút, giọng Piper, một máy: nghe được đoạn đầu trong 10 giây sau khi chép lời xong.
- **SC-002**: Bước ghép của video 5 phút xong trong 1 giây.
- **SC-003**: Cuối video 15 phút, tiếng lệch hình không quá 50 ms so với `dubbed.mp4`.

## Assumptions

- Ngoài phạm vi: không làm trình phát: việc đó thuộc #147.
- Ngoài phạm vi: không làm nhiều mức chất lượng.
- Ngoài phạm vi: không giữ các mảnh sau khi `dubbed.mp4` đã có quá 1 giờ.
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
- Cần xong trước: #118 (Viết ngắn lại câu dịch quá dài để lời khớp hình hơn).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
