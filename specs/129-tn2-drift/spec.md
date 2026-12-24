# Feature Specification: Đo lời lệch hình bao nhiêu ở ba chế độ (TN2)

**Feature Branch**: `129-tn2-drift`

**Issue**: [#129](https://github.com/tinhonline262/c19-dubbing/issues/129)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #129. Độ lệch giữa lời tiếng Anh và hình là số liệu trọng tâm thứ hai. Cần chứng minh từng cách khớp thời gian có tác dụng bao nhiêu, chứ không chỉ đưa ra một con số cuối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo lời lệch hình bao nhiêu ở ba chế độ (TN2) (Priority: P1)

Là người viết báo cáo, tôi chỉ ra được mỗi bước khớp thời gian giảm lệch bao nhiêu.

**Why this priority**: Đây là phần khác biệt của đề tài so với việc chỉ gọi ba mô hình nối nhau.

**Independent Test**: Tính lại p95 bằng tay cho một lượt và so với công cụ.

**Acceptance Scenarios**:

1. **Given** ba chế độ, cùng video, **When** đo, **Then** có ba bộ số so được với nhau.
2. **Given** 10 câu lệch nhất, **When** nghe lại, **Then** mỗi câu có nguyên nhân ghi ra.
3. **Given** chế độ đầy đủ, **When** so với mốc, **Then** biết p95 có dưới 800 ms không.

### Edge Cases

- Tệp bản dịch bị xóa giữa buổi: chế độ chỉ đọc báo lỗi ngay, không lặng lẽ dịch lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng CSV MUST có mã commit, cấu hình máy và kiểu mạng.
- **FR-002**: Mỗi cấu hình MUST chạy đủ 3 lần và lấy trung vị.
- **FR-003**: Lượt hỏng MUST được giữ trong CSV kèm lý do.
- **FR-004**: Ba chế độ MUST dùng cùng một bản dịch ban đầu.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đủ 18 lượt đo.
- **SC-002**: Có bảng p50, p95, lớn nhất và tỷ lệ câu lệch quá 500 ms cho từng chế độ.

## Assumptions

- Ngoài phạm vi: không chọn video cho đẹp số: dùng đúng video mẫu của các thí nghiệm khác.
- Cần xong trước: #126 (Chuẩn bị phòng đo: bốn laptop, mạng dây, tốc độ riêng từng máy).
- Cần xong trước: #118 (Viết ngắn lại câu dịch quá dài để lời khớp hình hơn).
- Cần xong trước: #124 (Ghi lại bản dịch để chạy lại mà không gọi Gemini).
- Không bắt đầu trước ngày 01/02/2027.
