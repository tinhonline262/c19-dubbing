# Feature Specification: Gửi email khi video xong, hỏng hoặc sắp bị xóa

**Feature Branch**: `167-email-notifications`

**Issue**: [#167](https://github.com/tinhonline262/c19-dubbing/issues/167)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #167. Người dùng tải video lên rồi đóng trang. Họ không biết lúc nào xong, và có người quay lại sau 7 ngày thì video đã bị xóa. Hai công tắc thông báo của trang Cài đặt mẫu đã bị bỏ ở #97 vì không có gì phía sau; giờ làm thật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Gửi email khi video xong, hỏng hoặc sắp bị xóa (Priority: P1)

Là giảng viên, tôi tải video rồi đi dạy, có thư khi nào xong.

**Why this priority**: Giảm số người quên quay lại và mất kết quả.

**Independent Test**: Máy chủ thư giả trong ca thử; thử thật trên staging.

**Acceptance Scenarios**:

1. **Given** video xong khi người dùng đã đóng trang, **When** chờ, **Then** có thư trong 1 phút.
2. **Given** người dùng tắt loại thư "xong", **When** video xong, **Then** không có thư, loại khác vẫn gửi.
3. **Given** video còn 24 giờ là bị xóa, **When** tới giờ, **Then** có đúng một thư nhắc.
4. **Given** máy chủ thư hỏng, **When** gửi, **Then** thử lại ba lần, job không bị ảnh hưởng.

### Edge Cases

- Người dùng đang mở trang khi video xong: không gửi thư.
- Tên video có ký tự xuống dòng: không chèn được tiêu đề giả vào thư.
- Khởi động lại giữa lúc gửi: không gửi hai thư.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Gửi thư hỏng MUST NOT làm hỏng job.
- **FR-002**: Mỗi sự kiện MUST gửi nhiều nhất một thư.
- **FR-003**: Liên kết tắt nhận MUST chạy được mà không cần đăng nhập.
- **FR-004**: Khóa SMTP MUST đọc từ biến môi trường.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Thư tới hộp thư chính của Gmail và của một trường đại học, không vào thư rác.

## Assumptions

- Ngoài phạm vi: không gửi thư quảng cáo.
- Ngoài phạm vi: không đưa lời giảng hay ảnh từ video vào thư, chỉ có tên video.
- Ngoài phạm vi: không gắn điểm ảnh theo dõi việc mở thư.
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #60 (Xem danh sách job và tiến độ theo thời gian thực qua API).
- Cần xong trước: #69 (Giới hạn dung lượng, số job và tự xóa sau 7 ngày).
- Cần xong trước: #97 (Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản).
- Cần xong trước: #70 (Chứng minh người này không xem được dữ liệu của người khác).
