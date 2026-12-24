# Feature Specification: Viết báo cáo phần thiết kế (mục 1 đến 6)

**Feature Branch**: `128-report-design`

**Issue**: [#128](https://github.com/tinhonline262/c19-dubbing/issues/128)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #128. Báo cáo có mười mục. Sáu mục đầu nói về bài toán, bản thử, quyết định thiết kế, giao thức, chuỗi AI và bảo mật; phần lớn đã có trong `docs/`, nên viết được trước khi có số đo cuối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Viết báo cáo phần thiết kế (mục 1 đến 6) (Priority: P1)

Là giảng viên chấm, tôi hiểu nhóm chọn gì và vì sao mà không phải đọc mã.

**Why this priority**: Viết sớm sáu mục này thì sau Tết chỉ còn phần số liệu.

**Independent Test**: Một người trong nhóm không viết phần đó đọc và tóm tắt lại được.

**Acceptance Scenarios**:

1. **Given** người chưa đọc mã, **When** đọc mục 4, **Then** tự vẽ lại được một lần gửi tệp.
2. **Given** người chấm hỏi vì sao không dùng UDP, **When** mở mục 3, **Then** có câu trả lời kèm phương án đã loại.

### Edge Cases

- Thiết kế đổi so với bản đầu: ghi cả lý do đổi, không giấu.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tính năng nêu trong báo cáo MUST chạy được ở bản nộp, hoặc ghi rõ là hướng phát triển.
- **FR-002**: Mọi nguồn ngoài MUST có trích dẫn.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Sáu mục đủ nội dung và được một thành viên khác đọc soát.

## Assumptions

- Ngoài phạm vi: không chép nguyên văn tài liệu của người khác; mọi nguồn ngoài có trích dẫn.
- Ngoài phạm vi: không mô tả phần chưa làm như đã làm.
- Cần xong trước: #47 (Cập nhật tài liệu thiết kế theo các quyết định của Phase 1).
- Cần xong trước: #125 (Nghiệm thu nhiều máy trên bốn laptop).
