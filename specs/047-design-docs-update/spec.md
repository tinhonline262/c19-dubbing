# Feature Specification: Cập nhật tài liệu thiết kế theo các quyết định của Phase 1

**Feature Branch**: `047-design-docs-update`

**Issue**: [#47](https://github.com/tinhonline262/c19-dubbing/issues/47)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #47. Owner đã chốt kế hoạch mới: tải video trên web, đăng nhập Google, có khu quản trị và credit, chia dự án thành các phase theo luồng người dùng. `docs/phases.md` và `docs/architecture.md` đã viết lại theo kế hoạch này, nhưng các tài liệu còn lại vẫn mô tả thiết kế cũ, nên người mới đọc sẽ làm sai.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cập nhật tài liệu thiết kế theo các quyết định của Phase 1 (Priority: P1)

Là người nhận issue, tôi đọc docs/ và thấy đúng những gì nhóm đang làm.

**Why this priority**: Tài liệu sai làm mọi issue sau bị hiểu sai.

**Independent Test**: Tìm các cụm đã bỏ trong docs/ và không thấy chỗ nào mô tả chúng như thiết kế hiện tại.

**Acceptance Scenarios**:

1. **Given** khách mở trang lộ trình, **When** tìm phase đang làm, **Then** thấy Phase 1 với đúng tên và cổng trong `docs/phases.md`.
2. **Given** người mới đọc phần đăng nhập trong `docs/design.md`, **When** tìm cách đăng nhập, **Then** thấy Google và cookie phiên, không thấy BCrypt hay JWT.

### Edge Cases

- Bảng công cụ và mốc của đồ án trong `docs/phases.md` không đưa lên trang lộ trình.
- Số liệu cũ của giọng lessac: ghi rõ là số đo cũ, không áp cho giọng mới.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tài liệu MUST mô tả đúng sáu quyết định đã chốt của Phase 1.
- **FR-002**: Tài liệu MUST NOT còn cách gọi P0 đến P8 của kế hoạch cũ.
- **FR-003**: Trang lộ trình MUST khớp với `docs/phases.md`.
- **FR-004**: Số đo trên trang web MUST trùng với `docs/design.md`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `grep -rn "BCrypt\|JWT" docs/` không trả về dòng nào mô tả cách đăng nhập hiện tại.
- **SC-002**: Trang `/roadmap` hiện đúng các phase trong `docs/phases.md`, theo đúng thứ tự.

## Assumptions

- Ngoài phạm vi: không viết mã backend.
- Ngoài phạm vi: không thiết kế chi tiết Phase 2 trở đi.
- Ngoài phạm vi: không đổi hợp đồng trong `contracts/`, trừ chỗ nhận bản dịch dần mà owner đã chọn ngày 24/12/2026.
