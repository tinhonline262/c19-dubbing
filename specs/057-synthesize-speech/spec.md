# Feature Specification: Đọc một câu tiếng Anh thành âm thanh

**Feature Branch**: `057-synthesize-speech`

**Issue**: [#57](https://github.com/tinhonline262/c19-dubbing/issues/57)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #57. Sau khi dịch, hệ thống đọc từng câu tiếng Anh bằng giọng tổng hợp có sẵn, không nhân bản giọng ai. Mô hình chạy trên CPU qua sherpa-onnx; khi thử trên một nhân, đọc nhanh hơn thời gian thực khoảng 7 lần.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đọc một câu tiếng Anh thành âm thanh (Priority: P1)

Là sinh viên quốc tế, tôi nghe giọng tiếng Anh rõ ràng thay cho tiếng Việt.

**Why this priority**: Đây là phần người dùng nghe thấy.

**Independent Test**: Đọc một câu, kiểm tệp WAV và độ dài.

**Acceptance Scenarios**:

1. **Given** câu 80 ký tự, tốc độ 1,0, **When** đọc, **Then** có tệp WAV dài từ 3 tới 8 giây.
2. **Given** tệp WAV đó, hệ số 1,25, **When** co lại, **Then** ngắn hơn bản đầu từ 19% tới 21%, cao độ không đổi.
3. **Given** câu rỗng, **When** đọc, **Then** báo lỗi rõ, không tạo tệp.

### Edge Cases

- Câu rất dài, trên 500 ký tự.
- Bốn luồng cùng đọc bằng một bản mô hình.
- Hệ số bằng 1: không gọi FFmpeg.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST trả về độ dài thật của âm thanh để tính độ lệch.
- **FR-002**: Hệ thống MUST NOT tăng tốc quá 1,25 lần.
- **FR-003**: Mỗi câu MUST chỉ phải đọc một lần, kể cả khi cần tăng tốc.
- **FR-004**: Từ điển MUST khai theo từng giọng, đúng kiểu âm vị mà giọng đó đã học.
- **FR-005**: Thêm giọng cùng loại mô hình MUST NOT phải sửa mã.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đọc nhanh hơn thời gian thực ít nhất 4 lần trên một nhân CPU.
- **SC-002**: Số ký tự mỗi giây của giọng được đo và ghi vào `languages.yml`.

## Assumptions

- Ngoài phạm vi: không chuẩn hóa số và chữ viết tắt: việc đó thuộc #42.
- Ngoài phạm vi: không thêm Kokoro.
- Ngoài phạm vi: không dùng tham số `speed` của mô hình: đo ngày 26/12/2026, đặt 1,25 thì Piper chỉ nhanh hơn 1,13 lần, và phải đọc lại cả câu mới biết cần nhanh bao nhiêu.
- Ngoài phạm vi: không rẽ nhánh theo tên giọng hay mã ngôn ngữ trong mã.
- Cần xong trước: #39 (Tải đủ mô hình AI bằng một lệnh).
