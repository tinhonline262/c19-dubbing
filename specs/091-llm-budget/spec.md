# Feature Specification: Dừng dịch khi chạm trần chi phí LLM của tháng

**Feature Branch**: `091-llm-budget`

**Issue**: [#91](https://github.com/tinhonline262/c19-dubbing/issues/91)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #91. Bước dịch gọi Gemini và tốn tiền thật của owner. Hiện hệ thống chỉ đếm token mà không có gì chặn, nên một lỗi lặp hoặc một người dùng quá tay có thể đốt hết ngân sách.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Dừng dịch khi chạm trần chi phí LLM của tháng (Priority: P1)

Là owner, tôi không bao giờ phải trả quá mức mình đã đặt.

**Why this priority**: Đây là chỗ duy nhất trong Phase 1 tiêu tiền thật theo lượng dùng.

**Independent Test**: Bộ dịch giả trả về số token định trước, đồng hồ giả để sang tháng.

**Acceptance Scenarios**:

1. **Given** đã dùng 4,99 $ trên trần 5 $, **When** dịch bài ước tính 0,02 $, **Then** không gọi Gemini, job vào `DEGRADED` với mã `TRANSLATION_BUDGET`.
2. **Given** job dừng vì chạm trần, **When** sang tháng mới rồi bấm dịch lại, **Then** job chạy tiếp tới `DONE`.
3. **Given** đã dùng 3 $, **When** ứng dụng khởi động lại, **Then** vẫn tính là đã dùng 3 $.

### Edge Cases

- Hai bài dịch cùng lúc ngay sát trần: vượt tối đa một bài.
- Phản hồi không có số token: ước tính theo số ký tự.
- Lúc giao tháng: tính theo giờ Việt Nam.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST NOT gọi LLM khi đã chạm trần.
- **FR-002**: Số đã dùng MUST còn sau khi khởi động lại.
- **FR-003**: Trần và giá MUST đọc từ cấu hình.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chi phí tự tính lệch không quá 5% so với trang thanh toán của Google, kiểm một lần với khóa thật.

## Assumptions

- Ngoài phạm vi: không sửa bản gọi Gemini.
- Ngoài phạm vi: không chia ngân sách theo từng người: credit lo việc đó.
- Cần xong trước: #53 (Dịch các câu bằng Gemini và từ chối phản hồi sai).
- Cần xong trước: #59 (Chạy một job từ đầu tới cuối bằng động cơ giả).
