# Feature Specification: Đo thêm máy thì nhanh hơn bao nhiêu (TN1)

**Feature Branch**: `127-tn1-speedup`

**Issue**: [#127](https://github.com/tinhonline262/c19-dubbing/issues/127)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #127. Câu hỏi chính của đề tài: chia một video cho nhiều máy có nhanh hơn không, và khi nào thì đáng chia. Theo ước tính với video 5 phút và 3 máy, giọng nhẹ Piper nhanh hơn khoảng 2,4 lần, giọng nặng Kokoro khoảng 2,9 lần. Issue này đo thật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo thêm máy thì nhanh hơn bao nhiêu (TN1) (Priority: P1)

Là người viết báo cáo, tôi trả lời được câu hỏi nên chia bao nhiêu máy bằng số đo thật.

**Why this priority**: Đây là thí nghiệm trọng tâm, không có thì báo cáo thiếu phần chính.

**Independent Test**: So tổng các khâu với tổng thời gian từng lượt.

**Acceptance Scenarios**:

1. **Given** giọng Piper, video 30 phút, 1 rồi 2 rồi 3 máy, **When** đo, **Then** có hệ số tăng tốc và phần không chia được.
2. **Given** cùng video 5 phút, giọng Piper rồi Kokoro, **When** đo với 1 và 3 máy, **Then** thấy giọng nặng lợi hơn khi thêm máy, có giải thích.
3. **Given** đoạn 15, 30, 60 giây, **When** đo với 3 máy, **Then** biết cỡ đoạn nào nhanh nhất.
4. **Given** nhóm đọc 8 và 30 giây, video 5 phút, giọng Kokoro, **When** đo với 3 máy, **Then** biết phần thời gian mất vì máy rảnh ở vòng cuối.

### Edge Cases

- Ba máy không đều nhau: hệ số lý tưởng nhỏ hơn 3, tính theo tốc độ riêng từng máy.
- Bài 30 phút lặp lại cùng nội dung sáu lần: không ảnh hưởng thời gian tính, nhưng ghi rõ trong báo cáo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng CSV MUST có mã commit, cấu hình máy và kiểu mạng.
- **FR-002**: Mỗi cấu hình MUST chạy đủ 3 lần và lấy trung vị.
- **FR-003**: Lượt hỏng MUST được giữ trong CSV kèm lý do.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đủ 30 lượt đo: 9 lượt video 30 phút, 6 lượt đổi cỡ đoạn, 3 lượt đổi cỡ nhóm đọc, 12 lượt so hai giọng.
- **SC-002**: Nhận xét nêu được khi nào nên thêm máy và khi nào không.

## Assumptions

- Ngoài phạm vi: không bỏ lượt chậm nhất mà không ghi lý do.
- Ngoài phạm vi: không so kết quả của hai mã commit khác nhau.
- Cần xong trước: #126 (Chuẩn bị phòng đo: bốn laptop, mạng dây, tốc độ riêng từng máy).
- Cần xong trước: #115 (Thêm giọng Kokoro nghe tự nhiên hơn).
- Không bắt đầu trước ngày 01/02/2027.
