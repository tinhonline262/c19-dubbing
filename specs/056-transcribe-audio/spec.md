# Feature Specification: Chép lời một tệp âm thanh tiếng Việt thành các câu có mốc thời gian

**Feature Branch**: `056-transcribe-audio`

**Issue**: [#56](https://github.com/tinhonline262/c19-dubbing/issues/56)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #56. Đây là bước đầu của việc lồng tiếng: nghe tiếng Việt và ghi lại thành chữ, mỗi câu có mốc bắt đầu và kết thúc. Mô hình chạy ngay trên CPU qua thư viện sherpa-onnx; bản thử ngày 23/12/2026 cho thấy cách này chạy được bằng Java.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chép lời một tệp âm thanh tiếng Việt thành các câu có mốc thời gian (Priority: P1)

Là giảng viên, tôi nhận phụ đề tiếng Việt khớp với lời mình nói.

**Why this priority**: Mọi bước sau đều dựa vào kết quả này.

**Independent Test**: Chép lời `samples/lecture-30s.mp4` đã tách tiếng và so với lời gốc.

**Acceptance Scenarios**:

1. **Given** tệp WAV 16 kHz có 6 câu, giữa các câu có khoảng lặng, **When** chép lời, **Then** có 6 câu, mốc bắt đầu lệch dưới 300 ms.
2. **Given** tệp WAV toàn im lặng, **When** chép lời, **Then** danh sách rỗng, không lỗi.
3. **Given** chưa tải mô hình, **When** khởi động máy xử lý, **Then** báo rõ thiếu tệp nào và lệnh để tải.

### Edge Cases

- Người nói liền 60 giây không nghỉ: câu bị cắt ở độ dài tối đa trong cấu hình.
- Tệp không phải 16 kHz mono: từ chối với thông báo rõ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST trả về mốc bắt đầu và kết thúc cho từng câu.
- **FR-002**: Hệ thống MUST NOT làm mất tiếng đầu câu.
- **FR-003**: Đường dẫn mô hình, số luồng và độ dài câu tối đa MUST đọc từ cấu hình.
- **FR-004**: Lời đã chép MUST NOT xuất hiện trong log.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trên bộ mẫu, tỷ lệ từ sai không quá 25%.
- **SC-002**: Xử lý nhanh hơn 10 lần thời gian thực trên một nhân CPU.

## Assumptions

- Ngoài phạm vi: không thêm dấu câu hay viết hoa: bước dịch sẽ làm.
- Ngoài phạm vi: không nối với máy điều phối.
- Ngoài phạm vi: không ghi lời ra log; lời nằm trong `Sensitive`.
- Cần xong trước: #39 (Tải đủ mô hình AI bằng một lệnh).
