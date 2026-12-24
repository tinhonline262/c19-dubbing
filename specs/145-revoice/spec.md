# Feature Specification: Làm lại video với giọng khác mà không phải chép lời và dịch lại

**Feature Branch**: `145-revoice`

**Issue**: [#145](https://github.com/tinhonline262/c19-dubbing/issues/145)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #145. Nghe xong mới thấy muốn đổi giọng thì hiện phải tải lại cả video và chờ từ đầu, dù lời đã chép và bản dịch đã có sẵn. Chỉ khâu đọc và khâu ghép là phải làm lại.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Làm lại video với giọng khác mà không phải chép lời và dịch lại (Priority: P1)

Là giảng viên, tôi thử giọng thứ hai trong vài phút thay vì làm lại từ đầu.

**Why this priority**: Bớt được khâu dịch tốn tiền và khâu chép lời tốn máy.

**Independent Test**: Bộ dịch giả đếm số lần gọi bước dịch: phải bằng 0.

**Acceptance Scenarios**:

1. **Given** job đã xong với giọng Piper, **When** tạo bản giọng Kokoro, **Then** job mới xong, không dịch lại và không chép lời lại.
2. **Given** bản dịch đã sửa ba câu, **When** tạo bản giọng khác, **Then** ba câu đó giữ nguyên trong bản mới.
3. **Given** xóa job gốc, **When** mở job mới, **Then** vẫn xem được.
4. **Given** không đủ credit, **When** tạo, **Then** 402 `INSUFFICIENT_CREDIT`, không tạo job.

### Edge Cases

- Job gốc đang `REVISING` hoặc chưa `DONE`: 409 `INVALID_STATE`.
- Job gốc hết hạn lưu ngay lúc đang chép: báo lỗi và hoàn credit.
- Giọng mới đọc chậm hơn nên có thêm câu tràn: bước viết ngắn vẫn chạy như job thường và tính vào trần chi phí.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản giọng mới MUST NOT dịch lại hay chép lời lại.
- **FR-002**: Xóa một job MUST NOT ảnh hưởng job kia.
- **FR-003**: Chỉ chủ của job MUST tạo được bản mới từ nó.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Với video 5 phút và giọng Piper, bản giọng mới xong nhanh hơn làm từ đầu ít nhất 30%.

## Assumptions

- Ngoài phạm vi: không dùng chung tệp giữa hai job: chép sang để mỗi job tự lo việc xóa của mình.
- Ngoài phạm vi: không dùng lại dữ liệu giữa hai tài khoản.
- Ngoài phạm vi: không đổi ngôn ngữ: việc đó thuộc #184.
- Cần xong trước: #120 (Cho người dùng chọn giọng đọc khi tải video lên).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
