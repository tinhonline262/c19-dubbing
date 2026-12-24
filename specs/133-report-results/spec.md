# Feature Specification: Viết báo cáo phần số liệu, nhật ký AI và hạn chế (mục 7 đến 10)

**Feature Branch**: `133-report-results`

**Issue**: [#133](https://github.com/tinhonline262/c19-dubbing/issues/133)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #133. Bốn mục cuối trả lời: đo được gì, dùng AI ra sao, còn hạn chế nào, làm gì tiếp. Đây là phần cần số đo thật nên chỉ viết được sau buổi đo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Viết báo cáo phần số liệu, nhật ký AI và hạn chế (mục 7 đến 10) (Priority: P1)

Là giảng viên chấm, tôi tin số liệu vì thấy cách đo và chỗ có thể sai.

**Why this priority**: Đây là phần chấm nặng nhất của báo cáo.

**Independent Test**: Chọn ngẫu nhiên năm con số và lần ngược về đúng dòng CSV.

**Acceptance Scenarios**:

1. **Given** một con số trong mục 7, **When** lần ngược, **Then** tới đúng CSV, mã commit và cấu hình máy.
2. **Given** một mốc không đạt, **When** đọc mục 7, **Then** thấy số thật và giải thích.
3. **Given** người chấm hỏi nhóm dùng AI thế nào, **When** mở mục 8, **Then** có số lượng, ví dụ lỗi và người duyệt.

### Edge Cases

- Thí nghiệm không kịp đo: ghi rõ là chưa đo và đưa vào mục 9.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi con số trong báo cáo MUST lần được về CSV trong repo.
- **FR-002**: Mốc không đạt MUST được nêu rõ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mười mục đủ, đã qua một lượt đọc soát của người khác trong nhóm.

## Assumptions

- Ngoài phạm vi: không giấu số không đạt mốc: ghi số thật và giải thích.
- Ngoài phạm vi: không thêm số ước tính vào chỗ của số đo.
- Cần xong trước: #132 (Dựng mọi biểu đồ và bảng của báo cáo từ CSV bằng một lệnh).
- Cần xong trước: #128 (Viết báo cáo phần thiết kế (mục 1 đến 6)).
- Không bắt đầu trước ngày 11/02/2027.
