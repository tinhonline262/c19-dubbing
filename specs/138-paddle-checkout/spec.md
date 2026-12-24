# Feature Specification: Mở khung thanh toán Paddle ngay trên trang Credit

**Feature Branch**: `138-paddle-checkout`

**Issue**: [#138](https://github.com/tinhonline262/c19-dubbing/issues/138)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #138. Paddle không có trang thanh toán riêng cho website: khung nhập thẻ mở đè lên chính trang của mình, bằng mã Paddle.js tải từ máy chủ của họ. Trang đang chặn mọi mã lạ, nên phải mở đúng ba địa chỉ của Paddle và chỉ ở trang Credit.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mở khung thanh toán Paddle ngay trên trang Credit (Priority: P1)

Là owner, tôi mua thử được một gói bằng thẻ giả mà không rời trang Credit.

**Why this priority**: Đây là bước cuối để luồng mua đi trọn vòng trong trình duyệt.

**Independent Test**: Ca thử giao diện với API giả; thử tay với sandbox và thẻ `4242 4242 4242 4242`.

**Acceptance Scenarios**:

1. **Given** người được phép mua, **When** bấm "Mua" ở gói 300 credit, **Then** khung Paddle mở đè lên trang, ghi đúng 19 $.
2. **Given** trả bằng thẻ thử, **When** khung đóng, **Then** trang hiện "Đang chờ Paddle xác nhận", rồi số dư mới khi có credit.
3. **Given** đóng khung mà chưa trả, **When** quay lại trang, **Then** đơn vẫn chờ, bấm mua lại được.
4. **Given** người không được phép mua, **When** mở trang Credit, **Then** không thấy nút mua, không tải mã của Paddle.

### Edge Cases

- Trình chặn quảng cáo chặn Paddle.js: nói rõ và cho thử lại.
- Quá 2 phút chưa có xác nhận: nói credit sẽ tự tới, không báo lỗi.
- Mở `checkoutUrl` của người khác: máy chủ không cho xem đơn đó.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Paddle.js MUST chỉ được nạp ở trang Credit.
- **FR-002**: Chính sách nội dung của các trang khác MUST NOT đổi.
- **FR-003**: Trang MUST ghi credit bằng số phút video, và MUST NOT ghi giá trị tiền của credit.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mua thử từ đầu tới cuối mà không có lỗi CSP nào trong bảng điều khiển.
- **SC-002**: Trang chủ và `/admin/` vẫn chặn được mã từ `cdn.paddle.com`.

## Assumptions

- Ngoài phạm vi: không coi sự kiện `checkout.completed` của trình duyệt là đã trả tiền: chỉ dùng để đổi giao diện.
- Ngoài phạm vi: không nạp Paddle.js ở trang nào khác, kể cả khi `packs` rỗng.
- Ngoài phạm vi: không ghi credit đáng giá bao nhiêu tiền.
- Cần xong trước: #99 (Tạo đơn mua credit qua Paddle sandbox).
- Cần xong trước: #93 (Cho người dùng xem số dư credit và báo sớm khi không đủ).
- Cần xong trước: #87 (Chặn mã lạ và chặn nhúng khung trên trang web).
