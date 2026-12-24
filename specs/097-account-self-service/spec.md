# Feature Specification: Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản

**Feature Branch**: `097-account-self-service`

**Issue**: [#97](https://github.com/tinhonline262/c19-dubbing/issues/97)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #97. Trang Cài đặt hiện là biểu mẫu mẫu, bấm lưu không có tác dụng. Người dùng thật cần biết mình đang đăng nhập bằng email nào, đăng xuất được khỏi máy lạ và xóa được mọi dữ liệu của mình mà không phải nhờ ai.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản (Priority: P1)

Là giảng viên, tôi tự xóa được mọi thứ hệ thống biết về mình.

**Why this priority**: Xóa dữ liệu của mình là quyền của người dùng, và là điều trang quyền riêng tư sẽ hứa.

**Independent Test**: Tạo tài khoản có ba job giả, xóa, rồi tìm email đó trong database và kho tệp.

**Acceptance Scenarios**:

1. **Given** đang đăng nhập trên hai trình duyệt, **When** bấm đăng xuất mọi thiết bị, **Then** cả hai phải đăng nhập lại.
2. **Given** có ba video, một video đang xử lý, **When** xóa tài khoản và xác nhận, **Then** mọi video, tệp và phiên biến mất, việc đang chờ bị hủy.
3. **Given** đã xóa tài khoản, **When** đăng nhập lại bằng email cũ, **Then** thấy thông báo chưa được mời.

### Edge Cases

- Quản trị viên tự xóa mình: nhận 409 `INVALID_STATE`, giao diện giải thích vì sao.
- Kho tệp lỗi giữa chừng: tài khoản vẫn khóa, lần dọn sau xóa nốt.
- Bấm xóa hai lần liền.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Sau khi xóa, database và kho tệp MUST NOT còn `sub`, email, tên, video, phụ đề hay lời giảng của người đó.
- **FR-002**: Xóa tài khoản MUST NOT sửa hay xóa bút toán cũ; chỉ được thêm `REFUND` cho job chưa `DONE`, như mọi lần xóa job.
- **FR-003**: Xóa tài khoản MUST hỏi lại trước khi làm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Xóa tài khoản có 5 video xong trong 30 giây.
- **SC-002**: Tìm email đã xóa trong mọi bảng: không có dòng nào.

## Assumptions

- Ngoài phạm vi: không khôi phục tài khoản đã xóa.
- Ngoài phạm vi: không cho đổi email hay tên: hai mục này lấy từ Google.
- Ngoài phạm vi: không gửi email.
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
