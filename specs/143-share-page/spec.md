# Feature Specification: Trang xem cho người nhận link, chạy tốt trên điện thoại

**Feature Branch**: `143-share-page`

**Issue**: [#143](https://github.com/tinhonline262/c19-dubbing/issues/143)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #143. Sinh viên mở link bằng điện thoại, trong ứng dụng nhắn tin, nhiều khi không có tai nghe. Trang phải mở nhanh, phát được ngay trong trang và có phụ đề sẵn.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trang xem cho người nhận link, chạy tốt trên điện thoại (Priority: P1)

Là sinh viên, tôi bấm link trong nhóm lớp và xem được ngay trên điện thoại.

**Why this priority**: Đa số người nhận link dùng điện thoại; đây là điều kiện của cổng Phase 3.

**Independent Test**: Playwright với khung iPhone và Android; thử tay trên một máy thật mỗi loại.

**Acceptance Scenarios**:

1. **Given** mở link trên điện thoại, **When** bấm phát, **Then** video chạy trong trang, có phụ đề Anh.
2. **Given** xoay ngang, **When** xem tiếp, **Then** không mất vị trí, phụ đề không bị che.
3. **Given** chủ vừa thu hồi link, **When** tải lại trang, **Then** thấy câu "Link này không còn dùng được".

### Edge Cases

- Trình duyệt trong ứng dụng nhắn tin chặn tự phát: hiện nút phát rõ ràng.
- Mạng 3G: có hình trong 5 giây hoặc hiện đang tải.
- Máy không giải mã được HEVC của video quay bằng điện thoại: nói rõ lý do, cho tải về nếu chủ cho phép; bản H.264 tự tạo thì để #203.
- Địa chỉ không có mã: đưa về trang chủ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mã chia sẻ MUST NOT nằm ở phần địa chỉ gửi lên máy chủ web.
- **FR-002**: Trang MUST dùng được ở khung 375 px, bằng bàn phím và bằng trình đọc màn hình.
- **FR-003**: Trang MUST NOT hiện email hay tên tài khoản của chủ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trang xem nặng dưới 250 KB chưa tính video.
- **SC-002**: Xem trọn video mẫu trên một iPhone và một máy Android thật.

## Assumptions

- Ngoài phạm vi: không bắt người xem đăng nhập.
- Ngoài phạm vi: không gắn mã theo dõi của bên thứ ba.
- Ngoài phạm vi: không làm bình luận hay lượt xem.
- Cần xong trước: #140 (Tạo và thu hồi link chia sẻ chỉ xem).
- Cần xong trước: #96 (Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR).
