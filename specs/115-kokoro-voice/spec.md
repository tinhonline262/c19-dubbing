# Feature Specification: Thêm giọng Kokoro nghe tự nhiên hơn

**Feature Branch**: `115-kokoro-voice`

**Issue**: [#115](https://github.com/tinhonline262/c19-dubbing/issues/115)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #115. Giọng Piper đang dùng đọc nhanh nhưng đều đều. Kokoro nghe tự nhiên hơn nhưng nặng gấp khoảng chín lần, nên chỉ đáng dùng khi có nhiều máy. Đây cũng là giọng làm rõ lợi ích của việc chia máy trong thử nghiệm TN1.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thêm giọng Kokoro nghe tự nhiên hơn (Priority: P1)

Là giảng viên, tôi muốn bản tiếng Anh nghe giống người nói hơn.

**Why this priority**: Có hai giọng nặng nhẹ khác nhau thì mới chứng minh được khi nào nên chia máy.

**Independent Test**: Chạy bộ ca thử hợp đồng; nghe 20 câu bài giảng.

**Acceptance Scenarios**:

1. **Given** máy xử lý có mô hình Kokoro, **When** đăng ký, **Then** khai thêm khả năng đọc giọng `en-kokoro`.
2. **Given** chỉ một trong hai máy có mô hình, **When** chạy job giọng này, **Then** chỉ máy đó nhận việc đọc, job vẫn xong.
3. **Given** cùng một câu, hai giọng, **When** đọc, **Then** cả hai đủ từ, độ dài khác nhau và được tính đúng vào khớp thời gian.

### Edge Cases

- Câu dài trên 500 ký tự.
- Từ không có trong từ điển: đi qua bộ chuẩn hóa ở #42 như Piper.
- Thiếu bộ nhớ: đo và ghi mức tối thiểu cho mỗi container.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản Kokoro MUST đạt cùng bộ ca thử hợp đồng với bản Piper.
- **FR-002**: Thêm giọng MUST NOT phải sửa `coordinator` hay `.proto`.
- **FR-003**: Giấy phép mô hình MUST được ghi cùng liên kết gốc.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Hệ số thời gian xử lý trên một nhân CPU của cả hai bản được đo và ghi vào `docs/models.md`, kèm bản đã chọn.
- **SC-002**: Đọc 20 câu bài giảng: không câu nào thiếu từ.

## Assumptions

- Ngoài phạm vi: không rẽ nhánh theo tên giọng trong chuỗi xử lý.
- Ngoài phạm vi: không đổi giọng mặc định.
- Ngoài phạm vi: không dùng cách cần `espeak-ng`: giấy phép GPL-3.0 không hợp với dự án MIT.
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
