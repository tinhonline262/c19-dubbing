# Feature Specification: Quay video demo dự phòng và viết kịch bản demo

**Feature Branch**: `135-demo-kit`

**Issue**: [#135](https://github.com/tinhonline262/c19-dubbing/issues/135)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #135. Demo trực tiếp phụ thuộc Wi-Fi của phòng, bốn laptop và dịch vụ dịch bên ngoài. Hỏng một thứ là mất phần trình diễn, nên phải có video dự phòng quay lúc mọi thứ đang chạy tốt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Quay video demo dự phòng và viết kịch bản demo (Priority: P1)

Là người trình bày, tôi không lo mất mạng giữa buổi bảo vệ.

**Why this priority**: Video quay được trước Tết là bảo hiểm rẻ nhất cho buổi bảo vệ.

**Independent Test**: Một thành viên khác diễn lại theo kịch bản mà không hỏi thêm.

**Acceptance Scenarios**:

1. **Given** phòng không có Internet, **When** chạy với bản dịch đã ghi, **Then** demo vẫn đi hết kịch bản.
2. **Given** một laptop hỏng, **When** chiếu video dự phòng, **Then** người xem vẫn thấy đủ các bước.

### Edge Cases

- Máy chiếu chỉ có độ phân giải thấp: chữ trong video vẫn đọc được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Video dự phòng MUST quay từ đúng bản mã dùng để đo.
- **FR-002**: Kịch bản MUST có phần tắt một máy giữa chừng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Diễn thử ba lần, mỗi lần không quá 5 phút.

## Assumptions

- Ngoài phạm vi: không dùng bài giảng hay giọng của người chưa đồng ý.
- Ngoài phạm vi: không cắt ghép làm video nhanh hơn thật mà không ghi chú.
- Cần xong trước: #125 (Nghiệm thu nhiều máy trên bốn laptop).
- Cần xong trước: #124 (Ghi lại bản dịch để chạy lại mà không gọi Gemini).
- Không bắt đầu trước ngày 03/02/2027.
