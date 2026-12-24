# Feature Specification: Trang tạo và thu hồi khóa API

**Feature Branch**: `157-api-keys-page`

**Issue**: [#157](https://github.com/tinhonline262/c19-dubbing/issues/157)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #157. Khóa chỉ hiện một lần, nên trang phải giúp người dùng chép đúng lúc và biết khóa nào đang ở đâu để thu hồi khi mất máy.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trang tạo và thu hồi khóa API (Priority: P1)

Là người dùng, tôi mất laptop thì thu hồi được đúng khóa trên máy đó.

**Why this priority**: Khóa không có chỗ quản lý thì sẽ bị quên và lộ.

**Independent Test**: Ca thử giao diện với API giả.

**Acceptance Scenarios**:

1. **Given** chưa có khóa nào, **When** mở trang, **Then** thấy giải thích ngắn và nút tạo khóa.
2. **Given** vừa tạo khóa, **When** đóng hộp thoại, **Then** không xem lại được khóa, chỉ thấy phần đầu.
3. **Given** bấm thu hồi, **When** xác nhận, **Then** khóa biến mất khỏi bảng và không dùng được nữa.

### Edge Cases

- Đã đủ 5 khóa: nút tạo tắt kèm lý do.
- Trình duyệt không cho chép: chọn sẵn chữ để chép tay.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Khóa đầy đủ MUST chỉ hiện một lần.
- **FR-002**: Trang MUST NOT ghi khóa vào địa chỉ, `localStorage` hay log của trình duyệt.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tạo và dùng được khóa đầu tiên trong 1 phút theo đúng ví dụ trên trang.

## Assumptions

- Ngoài phạm vi: không lưu khóa trong trình duyệt.
- Ngoài phạm vi: không cho sửa khóa: muốn đổi thì tạo khóa mới.
- Cần xong trước: #152 (Cấp và thu hồi khóa API).
- Cần xong trước: #97 (Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản).
