# Feature Specification: Thêm tiếng Nhật chỉ bằng cấu hình

**Feature Branch**: `190-japanese-voice`

**Issue**: [#190](https://github.com/tinhonline262/c19-dubbing/issues/190)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #190. Thiết kế hứa rằng thêm một ngôn ngữ mà động cơ sẵn có đã hỗ trợ thì chỉ sửa cấu hình và tải mô hình. Tiếng Nhật là phép thử thật đầu tiên cho lời hứa đó.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thêm tiếng Nhật chỉ bằng cấu hình (Priority: P1)

Là giảng viên, tôi có bản tiếng Nhật từ đúng video đã tải.

**Why this priority**: Chứng minh thiết kế mở rộng được thật, không chỉ trên giấy.

**Independent Test**: Chạy video mẫu 5 phút và nghe.

**Acceptance Scenarios**:

1. **Given** đã thêm cấu hình và mô hình, **When** tải video, chọn tiếng Nhật, **Then** có video và phụ đề tiếng Nhật.
2. **Given** xem lại thay đổi trong PR, **When** tìm tệp Java bị sửa, **Then** không có tệp nào.

### Edge Cases

- Tiếng Nhật không có khoảng trắng giữa các từ: cách ngắt câu và đếm ký tự phải kiểm lại.
- Không có giọng nào đạt giấy phép: dừng và ghi kết quả khảo sát.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mô hình MUST có giấy phép cho dùng thương mại.
- **FR-002**: Thêm ngôn ngữ MUST NOT sửa mã Java.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Người bản ngữ chấm ít nhất 16 trên 20 câu là nghe hiểu được.

## Assumptions

- Ngoài phạm vi: không thêm nhiều ngôn ngữ cùng lúc.
- Ngoài phạm vi: không bật cho khách khi chưa có người bản ngữ nghe thử.
- Cần xong trước: #184 (Cho chọn ngôn ngữ đích khi tải video).
