# Feature Specification: Cập nhật tài liệu thiết kế theo các quyết định của Phase 1

**Feature Branch**: `047-design-docs-update`

**Issue**: [#47](https://github.com/tinhonline262/c19-dubbing/issues/47)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #47. Owner vừa chốt kế hoạch mới: tải video trên web, đăng nhập Google, và chia dự án thành 5 phase theo luồng người dùng. `docs/` vẫn mô tả thiết kế cũ, nên người mới đọc sẽ làm sai.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cập nhật tài liệu thiết kế theo các quyết định của Phase 1 (Priority: P1)

Là người nhận issue, tôi đọc docs/ và thấy đúng những gì nhóm đang làm.

**Why this priority**: Tài liệu sai làm mọi issue sau bị hiểu sai.

**Independent Test**: Tìm các cụm đã bỏ trong docs/ và không thấy chỗ nào mô tả chúng như thiết kế hiện tại.

**Acceptance Scenarios**:

1. **Given** người mới đọc `docs/phases.md`, **When** tìm phase đang làm, **Then** thấy Phase 1 với cổng nghiệm thu đo được.
2. **Given** người mới đọc phần đăng nhập trong `docs/design.md`, **When** tìm cách đăng nhập, **Then** thấy Google và cookie phiên, không thấy BCrypt hay JWT.

### Edge Cases

- Trang lộ trình trên web lấy nội dung từ `phases.md`: phải đổi cùng lúc.
- Số liệu cũ của giọng lessac: ghi rõ là số đo cũ, không áp cho giọng mới.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tài liệu MUST mô tả đúng sáu quyết định đã chốt của Phase 1.
- **FR-002**: `phases.md` MUST ghi mục tiêu, việc không làm và cổng nghiệm thu của từng phase.
- **FR-003**: Trang lộ trình MUST khớp với `phases.md`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `grep -rn "BCrypt\|JWT" docs/` không trả về dòng nào mô tả cách đăng nhập hiện tại.
- **SC-002**: Trang `/roadmap` hiện đúng 5 phase.

## Assumptions

- Ngoài phạm vi: không viết mã backend.
- Ngoài phạm vi: không thiết kế chi tiết Phase 2 trở đi.
- Ngoài phạm vi: không đổi hợp đồng trong `contracts/` của spec này; muốn đổi thì bình luận để owner quyết.
