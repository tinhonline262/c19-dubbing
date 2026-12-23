# Feature Specification: Chặn PR viết mã mà thiếu spec, plan hoặc tasks

**Feature Branch**: `049-spec-gate`

**Issue**: [#49](https://github.com/tinhonline262/c19-dubbing/issues/49)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #49. Dự án yêu cầu mọi thay đổi mã phải có spec để duyệt, và spec, plan, tasks nằm cùng PR với mã. Hiện chỉ có tài liệu nhắc, chưa có gì chặn PR thiếu chúng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chặn PR viết mã mà thiếu spec, plan hoặc tasks (Priority: P1)

Là người duyệt, tôi mở PR nào cũng thấy spec và issue tương ứng.

**Why this priority**: Không có spec thì không biết duyệt theo tiêu chí nào.

**Independent Test**: Chạy script kiểm với ba PR giả lập: đủ tệp, thiếu plan, và loại docs.

**Acceptance Scenarios**:

1. **Given** PR `feat(core): ...` có `Closes #23` nhưng thiếu `plan.md`, **When** CI chạy, **Then** CI báo lỗi và nêu đúng tệp thiếu.
2. **Given** PR `docs: ...` không có spec, **When** CI chạy, **Then** bước kiểm được bỏ qua và CI đạt.

### Edge Cases

- Mô tả PR chứa ký tự đặc biệt của shell: không được thực thi.
- Số issue dưới 100: thư mục có số 0 đứng đầu, ví dụ `specs/023-...`.
- `plan.md` còn nguyên mẫu chưa điền: coi như thiếu.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST chặn merge khi PR viết mã thiếu một trong ba tệp.
- **FR-002**: Hệ thống MUST chặn merge khi PR viết mã không trỏ tới issue nào.
- **FR-003**: Thông báo lỗi MUST nêu tệp thiếu.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ba PR giả lập cho đúng kết quả: đạt, lỗi, bỏ qua.
- **SC-002**: Kiểm tra chạy xong trong 1 phút.

## Assumptions

- Ngoài phạm vi: không kiểm PR của Dependabot và PR loại `docs`, `chore`, `ci`, `build`, `test`, `revert`.
- Ngoài phạm vi: không chấm nội dung spec.
- Ngoài phạm vi: không kiểm nhật ký AI: việc đó thuộc #72.
