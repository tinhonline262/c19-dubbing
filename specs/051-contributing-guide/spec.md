# Feature Specification: Hướng dẫn người mới nhận issue, mở PR và biết ai duyệt

**Feature Branch**: `051-contributing-guide`

**Issue**: [#51](https://github.com/tinhonline262/c19-dubbing/issues/51)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #51. Người ngoài dự án mở `CONTRIBUTING.md` hiện chưa biết cách nhận việc, và mẫu issue chỉ có hai ô nên thiếu thông tin để làm. Issue này viết đủ quy trình từ lúc nhận việc tới lúc PR được merge.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Hướng dẫn người mới nhận issue, mở PR và biết ai duyệt (Priority: P1)

Là người mới, tôi đọc một tệp và biết cách nhận issue, đặt tên nhánh, mở PR và chờ ai duyệt.

**Why this priority**: Giảm số câu hỏi lặp lại cho owner.

**Independent Test**: Một người chưa đọc tài liệu khác trả lời đúng 5 câu hỏi về quy trình sau khi đọc CONTRIBUTING.md.

**Acceptance Scenarios**:

1. **Given** người mới muốn làm một issue chưa ai nhận, **When** đọc CONTRIBUTING.md, **Then** biết phải bình luận xin nhận và đợi được gán.
2. **Given** người dùng bấm New issue, **When** chọn mẫu Tính năng, **Then** thấy đủ bảy mục, mục bắt buộc không để trống được.

### Edge Cases

- Issue có nhãn `blocked` hoặc `owner-only`: tài liệu ghi rõ là chưa nhận hoặc không nhận được.
- Người nhận bỏ dở: tài liệu ghi cách trả lại issue.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tài liệu MUST nói rõ ai duyệt mã thường và ai duyệt phần deploy, bảo mật.
- **FR-002**: Mẫu issue tính năng MUST có đủ bảy mục đã nêu.
- **FR-003**: Tài liệu MUST giải thích mọi nhãn đang dùng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mở trang New issue trên GitHub thấy ba mẫu: Báo lỗi, Tính năng, Bảo trì.
- **SC-002**: CONTRIBUTING.md trả lời được: nhận việc thế nào, tên nhánh, mở PR, ai duyệt, nhãn nghĩa là gì.

## Assumptions

- Ngoài phạm vi: không sửa `CODEOWNERS`: owner tự sửa khi có tên thành viên.
- Ngoài phạm vi: không viết lại phần Spec Kit và Bảng việc đã có.
