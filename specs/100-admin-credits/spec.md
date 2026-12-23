# Feature Specification: Cho quản trị viên cộng, trừ credit kèm lý do

**Feature Branch**: `100-admin-credits`

**Issue**: [#100](https://github.com/tinhonline262/c19-dubbing/issues/100)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #100. Phase 1 không bán credit, nên người dùng hết credit thì owner phải cộng thêm được. Mỗi lần cộng hay trừ phải có lý do, để sau này xem lại sổ vẫn hiểu.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho quản trị viên cộng, trừ credit kèm lý do (Priority: P1)

Là owner, tôi cộng thêm 60 credit cho một giảng viên và ghi lại vì sao.

**Why this priority**: Không có nút này thì hết credit là người dùng bị kẹt.

**Independent Test**: Cộng, trừ, gửi lặp ở chế độ `dev` rồi so sổ với nhật ký thao tác.

**Acceptance Scenarios**:

1. **Given** số dư 5, **When** cộng 60 với lý do "Dùng thử tháng 1", **Then** số dư 65; lịch sử của người đó và nhật ký thao tác đều có dòng này.
2. **Given** bấm gửi hai lần liền, **When** máy chủ nhận cả hai, **Then** chỉ có một bút toán.
3. **Given** số dư 5, **When** trừ 10, **Then** nhận 409 `INVALID_STATE`, số dư không đổi.
4. **Given** ô lý do để trống, **When** bấm gửi, **Then** không gửi được, ô đó báo lỗi.

### Edge Cases

- Số 0, số lẻ, hoặc quá mức tối đa mỗi lần trong cấu hình: bị từ chối.
- Quản trị viên cộng cho chính mình: được phép, vẫn ghi nhật ký.
- Tài khoản đang bị khóa: vẫn chỉnh được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi lần chỉnh MUST có lý do và người chỉnh.
- **FR-002**: Gửi lại cùng một yêu cầu MUST NOT cộng hai lần.
- **FR-003**: Trừ credit MUST NOT làm số dư âm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Số dòng `ADJUST` trong sổ bằng số dòng `CREDIT_ADJUSTED` trong nhật ký thao tác.

## Assumptions

- Ngoài phạm vi: không sửa hay xóa bút toán cũ: chỉnh sai thì ghi thêm một bút toán ngược lại.
- Ngoài phạm vi: không làm chức năng xin thêm credit cho người dùng.
- Cần xong trước: #94 (Cho quản trị viên mời, khóa và mở lại tài khoản).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
