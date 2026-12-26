# Feature Specification: Tách và ghép video thật trong chuỗi job

**Feature Branch**: `065-media-tasks`

**Issue**: [#65](https://github.com/tinhonline262/c19-dubbing/issues/65)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #65. Chuỗi job đang chạy bằng động cơ giả. Issue này thay hai bước đầu và cuối bằng phần xử lý video thật chạy trên máy xử lý, có tải và gửi tệp qua LDTP.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tách và ghép video thật trong chuỗi job (Priority: P1)

Là người dùng, tôi tải video thật lên và nhận lại video thật.

**Why this priority**: Đưa phần xử lý video vào chỗ được cách ly khỏi các khóa.

**Independent Test**: Chạy cả máy điều phối và máy xử lý với video mẫu 30 giây, phần AI vẫn giả.

**Acceptance Scenarios**:

1. **Given** video mẫu 30 giây, **When** chạy chuỗi job, **Then** nhận video MP4 cùng độ dài.
2. **Given** máy xử lý xin tệp của việc khác, **When** tải, **Then** nhận `FORBIDDEN`.
3. **Given** tệp hỏng, **When** chạy chuỗi job, **Then** job vào `FAILED` với mã lý do đúng, không thử lại 3 lần.

### Edge Cases

- Hết chỗ trong `/tmp`: việc báo lỗi rõ và dọn sạch.
- Việc bị thu hồi khi FFmpeg đang chạy: tiến trình bị dừng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Máy xử lý MUST chỉ tải được tệp của việc đang mượn.
- **FR-002**: Máy xử lý MUST xóa mọi tệp tạm khi việc kết thúc, kể cả khi lỗi.
- **FR-003**: Tệp hỏng MUST được phân biệt với lỗi tạm thời.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Video mẫu 5 phút qua tách và ghép trong 20 giây trên laptop, kể cả lúc tải và gửi tệp.
- **SC-002**: Sau 20 việc, thư mục tạm trống.

## Assumptions

- Ngoài phạm vi: không gắn chép lời hay đọc tiếng Anh.
- Ngoài phạm vi: không sửa `.proto` hay LDTP.
- Cần xong trước: #43 (Tách video thành các đoạn tiếng, từ chối tệp hỏng).
- Cần xong trước: #41 (Ghép giọng tiếng Anh vào video đúng mốc thời gian).
- Cần xong trước: #25 (Cho máy xử lý gửi kết quả về máy điều phối qua LDTP).
- Cần xong trước: #61 (Cho máy xử lý xin việc và báo kết quả qua gRPC).
- Cần xong trước: #59 (Chạy một job từ đầu tới cuối bằng động cơ giả).
