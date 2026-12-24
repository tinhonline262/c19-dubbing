# Feature Specification: Tiện ích Chrome phát tiếng Anh trên trang xem của C19

**Feature Branch**: `175-extension-shell`

**Issue**: [#175](https://github.com/tinhonline262/c19-dubbing/issues/175)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #175. Người dạy thường đã có video gốc đặt sẵn ở nơi khác. Tiện ích cho người xem nghe tiếng Anh ngay trên video đang mở. Bước đầu chạy trên chính trang xem của C19, nơi nhóm kiểm soát được mọi thứ. Người mở link chia sẻ đã có đủ quyền nghe, nên tiện ích không cần khóa hay đăng nhập.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tiện ích Chrome phát tiếng Anh trên trang xem của C19 (Priority: P1)

Là người xem, tôi bấm một nút và nghe tiếng Anh trên video gốc.

**Why this priority**: Đây là khung để sau này chạy được trên trang khác.

**Independent Test**: Trang giả lập có thẻ video; thử tay bằng Load unpacked.

**Acceptance Scenarios**:

1. **Given** đã cài tiện ích, **When** mở link chia sẻ và bấm nút, **Then** nghe tiếng Anh, tiếng gốc nhỏ xuống.
2. **Given** bấm tắt, **When** nghe, **Then** tiếng gốc trở về đúng mức cũ.
3. **Given** link vừa bị thu hồi, **When** bấm nút, **Then** báo link không còn dùng được, video gốc không bị ảnh hưởng.

### Edge Cases

- Chrome đóng offscreen sau 30 giây không có tiếng: tạo lại khi phát tiếp.
- Đổi trang khi đang phát: dừng tiếng ngay.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tiện ích MUST NOT giữ khóa API, cookie hay thông tin đăng nhập.
- **FR-002**: Mã chia sẻ MUST NOT được lưu lại sau khi đóng trang, và MUST NOT vào log.
- **FR-003**: Tiện ích MUST chỉ xin đúng các quyền đang dùng.
- **FR-004**: Tắt tiện ích MUST trả lại đúng âm lượng ban đầu.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc bấm tới lúc có tiếng Anh dưới 2 giây.

## Assumptions

- Ngoài phạm vi: chưa xử lý tua, đổi tốc độ và lệch dần: việc đó thuộc #176.
- Ngoài phạm vi: không đưa khóa API vào tiện ích.
- Ngoài phạm vi: không chạy trên trang khác ngoài C19.
- Ngoài phạm vi: không tải mã từ mạng: Manifest V3 cấm.
- Cần xong trước: #174 (Phát riêng dải tiếng Anh, khớp trục thời gian với video gốc).
- Cần xong trước: #143 (Trang xem cho người nhận link, chạy tốt trên điện thoại).
