# Feature Specification: Chạy thí nghiệm bằng một lệnh và xuất CSV lặp lại được

**Feature Branch**: `121-experiment-runner`

**Issue**: [#121](https://github.com/tinhonline262/c19-dubbing/issues/121)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #121. Mỗi thí nghiệm của báo cáo phải chạy ba lần cho mỗi cấu hình, tổng cộng vài chục lượt. Làm tay thì dễ nhầm và thiếu thông tin. Cần một công cụ gửi video, chờ xong, gom số liệu và ghi CSV có đủ mã commit và cấu hình máy.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chạy thí nghiệm bằng một lệnh và xuất CSV lặp lại được (Priority: P1)

Là người đo, tôi chạy một lệnh rồi đi làm việc khác, quay lại là có số liệu.

**Why this priority**: Hiến pháp của dự án không cho dùng số liệu thiếu mã commit hoặc cấu hình máy.

**Independent Test**: Chạy một thí nghiệm nhỏ bằng động cơ giả trong CI.

**Acceptance Scenarios**:

1. **Given** cấu hình có 3 lần lặp, **When** chạy, **Then** có 3 dòng kết quả và một dòng trung vị.
2. **Given** một job hỏng giữa chừng, **When** chạy tiếp, **Then** ghi dòng hỏng kèm lý do, không bỏ qua im lặng.
3. **Given** số máy đã nhận việc khác cấu hình, **When** xong lượt chạy, **Then** lượt đó ghi là hỏng, công cụ dừng và nói rõ cần mấy máy.

### Edge Cases

- Mất mạng khi đang chờ: nối lại và chờ tiếp.
- Chạy lại cùng một thí nghiệm: ghi thêm vào tệp, không ghi đè.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng MUST có mã commit, cấu hình máy và kiểu mạng; thiếu `machines.json` thì công cụ MUST dừng.
- **FR-002**: Lượt hỏng MUST được ghi lại.
- **FR-003**: CSV MUST NOT chứa lời giảng hay email.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chạy cùng cấu hình hai lần trên cùng máy: trung vị lệch nhau dưới 10%.
- **SC-002**: Một lệnh chạy trọn một thí nghiệm.

## Assumptions

- Ngoài phạm vi: không tự bật tắt máy xử lý: in hướng dẫn cho người đo làm.
- Ngoài phạm vi: không ghi lời giảng vào CSV.
- Ngoài phạm vi: không vẽ biểu đồ: việc đó thuộc #132.
- Cần xong trước: #119 (Ghi lại mỗi khâu của job mất bao lâu và máy nào làm).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #44 (Tạo video bài giảng mẫu bằng giọng tổng hợp).
- Cần xong trước: #120 (Cho người dùng chọn giọng đọc khi tải video lên).
