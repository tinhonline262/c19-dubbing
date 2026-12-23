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
2. **Given** cùng câu, tốc độ 1,25, **When** đọc, **Then** ngắn hơn bản đầu từ 10% tới 25%.
3. **Given** câu rỗng, **When** đọc, **Then** báo lỗi rõ, không tạo tệp.

### Edge Cases

- Câu rất dài, trên 500 ký tự.
- Hai lần đọc cùng lúc từ hai luồng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST trả về độ dài thật của âm thanh để tính độ lệch.
- **FR-002**: Hệ thống MUST NOT tăng tốc quá 1,25 lần.
- **FR-003**: Thêm giọng cùng loại mô hình MUST NOT phải sửa mã.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đọc nhanh hơn thời gian thực ít nhất 4 lần trên một nhân CPU.
- **SC-002**: Số ký tự mỗi giây của giọng được đo và ghi vào `languages.yml`.

## Assumptions

- Ngoài phạm vi: không chuẩn hóa số và chữ viết tắt: việc đó thuộc #42.
- Ngoài phạm vi: không thêm Kokoro.
- Ngoài phạm vi: không rẽ nhánh theo tên giọng hay mã ngôn ngữ trong mã.
- Cần xong trước: #39 (Tải đủ mô hình AI bằng một lệnh).
