# Feature Specification: Ghép giọng tiếng Anh vào video đúng mốc thời gian

**Feature Branch**: `041-mux-video`

**Issue**: [#41](https://github.com/tinhonline262/c19-dubbing/issues/41)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #41. Sau khi có âm thanh tiếng Anh của từng câu, hệ thống đặt chúng vào đúng thời điểm rồi ghép với hình gốc thành một video hoàn chỉnh.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ghép giọng tiếng Anh vào video đúng mốc thời gian (Priority: P1)

Là giảng viên, tôi nhận một tệp MP4 có giọng tiếng Anh, mở được trên trình duyệt.

**Why this priority**: Đây là kết quả chính mà người dùng tải về.

**Independent Test**: Ghép vài tiếng bíp vào video tự sinh rồi đo vị trí của chúng.

**Acceptance Scenarios**:

1. **Given** ba tiếng bíp ở giây 1, 5 và 9, **When** ghép, **Then** tiếng bíp trong video ra đúng các mốc đó, sai số dưới 30 ms.
2. **Given** video gốc dài 10 giây, tiếng Anh hết ở giây 8, **When** ghép, **Then** video ra vẫn dài 10 giây.
3. **Given** video gốc dùng HEVC, **When** ghép, **Then** video ra là H.264, phát được trên Chrome và Firefox.

### Edge Cases

- Câu cuối tràn quá độ dài video: cắt ở cuối video.
- Các tệp WAV có tần số lấy mẫu khác nhau: báo lỗi rõ.
- Không có câu nào: video ra im lặng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Video ra MUST có cùng độ dài với video gốc, sai số tối đa 100 ms.
- **FR-002**: Video ra MUST phát được trên trình duyệt mà không phải tải hết.
- **FR-003**: Hình H.264 MUST được chép nguyên, không mã hóa lại.
- **FR-004**: Bộ nhớ dùng MUST NOT tăng theo số câu.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Sai số vị trí từng câu dưới 30 ms.
- **SC-002**: Video H.264 dài 5 phút ghép xong trong 5 giây.

## Assumptions

- Ngoài phạm vi: không giữ tiếng gốc: Phase 1 thay hẳn bằng tiếng Anh.
- Ngoài phạm vi: không nhúng phụ đề vào video.
- Ngoài phạm vi: không tính mốc thời gian: đầu vào đã có sẵn.
