# Feature Specification: Nhận báo vi phạm và gỡ link chia sẻ

**Feature Branch**: `149-share-abuse-report`

**Issue**: [#149](https://github.com/tinhonline262/c19-dubbing/issues/149)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #149. Từ khi có link công khai, C19 thành nơi người khác có thể phát video họ không có quyền. Chủ bản quyền phải có chỗ báo, và owner phải gỡ được trong vài phút mà không cần vào server.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nhận báo vi phạm và gỡ link chia sẻ (Priority: P1)

Là chủ bản quyền, tôi báo được một video sai và có người xử lý.

**Why this priority**: Không có chỗ báo và gỡ thì không nên mở link công khai.

**Independent Test**: Gửi báo cáo, gỡ link rồi mở lại link đó.

**Acceptance Scenarios**:

1. **Given** người xem thấy video vi phạm, **When** gửi báo cáo, **Then** quản trị viên thấy báo cáo mới.
2. **Given** quản trị viên bấm gỡ link, **When** người khác mở link, **Then** không xem được, chủ thấy lý do.
3. **Given** một người gửi 50 báo cáo trong một phút, **When** gửi tiếp, **Then** 429 `RATE_LIMITED`.

### Edge Cases

- Link đã bị chủ thu hồi trước khi xử lý: báo cáo vẫn còn và đóng được.
- Nội dung báo cáo chứa mã HTML: hiện nguyên chữ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Gỡ link MUST có nhật ký thao tác trong cùng giao dịch.
- **FR-002**: Cách liên hệ của người báo MUST chỉ quản trị viên thấy, và MUST xóa sau 90 ngày.
- **FR-003**: Trang quản trị MUST NOT phát được video của người dùng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc có báo cáo tới lúc gỡ được link: dưới 5 lần bấm.

## Assumptions

- Ngoài phạm vi: không cho quản trị viên mở video từ trang này: họ xử lý theo nội dung báo cáo.
- Ngoài phạm vi: không tự động gỡ theo số lượt báo.
- Ngoài phạm vi: không khóa tài khoản tự động.
- Cần xong trước: #143 (Trang xem cho người nhận link, chạy tốt trên điện thoại).
- Cần xong trước: #90 (Mở khu quản trị chỉ quản trị viên vào được, mọi thao tác đều ghi lại).
- Cần xong trước: #85 (Thêm trang Điều khoản sử dụng và Quyền riêng tư).
