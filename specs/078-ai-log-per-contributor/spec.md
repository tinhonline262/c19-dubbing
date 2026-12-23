# Feature Specification: Tách nhật ký AI theo từng người trong Excel

**Feature Branch**: `078-ai-log-per-contributor`

**Issue**: [#78](https://github.com/tinhonline262/c19-dubbing/issues/78)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #78. Mỗi dòng nhật ký đã ghi tài khoản GitHub, nhưng trang tổng hợp không cho biết spec do ai làm và không có chỗ xem riêng phần của một người. Owner cần nhật ký cụ thể của từng contributor.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tách nhật ký AI theo từng người trong Excel (Priority: P1)

Là owner, tôi xem được mỗi contributor đã làm những task nào, ở spec nào.

**Why this priority**: Báo cáo đề tài phải nêu phần việc của từng người.

**Independent Test**: Ghi log bằng hai tài khoản trong cùng một spec giả rồi đọc lại Excel.

**Acceptance Scenarios**:

1. **Given** hai người cùng làm một spec, **When** xuất Excel, **Then** trang "Tổng hợp" ghi cả hai tên, trang "Theo người" có một dòng cho mỗi người.
2. **Given** một người bị chặn ở T001 rồi người khác làm xong T001, **When** xuất Excel, **Then** người đầu có 1 bị chặn, người sau có 1 xong.
3. **Given** một người làm hai spec, **When** xuất Excel, **Then** người đó có hai dòng liền nhau, mỗi dòng dẫn tới một spec.

### Edge Cases

- Một người ghi bị chặn rồi tự làm xong cùng task: chỉ tính là xong.
- Chưa có log nào: Excel vẫn xuất được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Excel MUST cho biết những ai đã làm mỗi spec.
- **FR-002**: Excel MUST có số liệu riêng cho từng người ở từng spec.
- **FR-003**: Mỗi task MUST chỉ được tính một lần cho mỗi người, theo dòng log sau cùng của người đó.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Lọc một tên ở trang "Theo người" thì thấy đủ mọi spec và task người đó đã ghi.

## Assumptions

- Ngoài phạm vi: không đổi dạng `ai-log.jsonl`.
- Ngoài phạm vi: không gọi GitHub khi xuất: cùng dữ liệu phải ra cùng một tệp.
- Ngoài phạm vi: không liệt kê người được gán issue mà chưa ghi log nào: xem ở bảng Kanban.
- Cần xong trước: #76 (Ghi người chạy trong nhật ký AI bằng tên tài khoản GitHub).
