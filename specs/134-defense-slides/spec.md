# Feature Specification: Làm slide bảo vệ

**Feature Branch**: `134-defense-slides`

**Issue**: [#134](https://github.com/tinhonline262/c19-dubbing/issues/134)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #134. Buổi bảo vệ ngắn hơn báo cáo nhiều. Slide phải dẫn thẳng tới ba điều: giao thức tự viết chạy đúng, chia máy có lợi khi nào, lời khớp hình tới đâu.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Làm slide bảo vệ (Priority: P1)

Là người bảo vệ, tôi nói xong ba ý chính trong mười phút.

**Why this priority**: Slide là thứ hội đồng nhìn lâu nhất.

**Independent Test**: Trình bày thử trước một người ngoài nhóm và hỏi họ nhớ ba ý nào.

**Acceptance Scenarios**:

1. **Given** người ngoài nhóm xem hết, **When** hỏi lại, **Then** nhắc được ba ý chính.
2. **Given** hội đồng hỏi một câu trong danh sách, **When** trả lời, **Then** có số đo hoặc hình để chỉ vào.

### Edge Cases

- Bị cắt giờ còn một nửa: biết trước bỏ slide nào.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi con số trên slide MUST trùng với báo cáo.
- **FR-002**: Mỗi thành viên MUST trình bày ít nhất một phần mình làm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trình bày thử hai lần, đúng giờ cho phép.

## Assumptions

- Ngoài phạm vi: không chép đoạn văn của báo cáo lên slide.
- Ngoài phạm vi: không đưa số ước tính nếu đã có số đo.
- Cần xong trước: #132 (Dựng mọi biểu đồ và bảng của báo cáo từ CSV bằng một lệnh).
- Cần xong trước: #128 (Viết báo cáo phần thiết kế (mục 1 đến 6)).
- Không bắt đầu trước ngày 11/02/2027.
