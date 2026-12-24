# Feature Specification: Tải video lên bằng một lệnh, đứt mạng tự gửi tiếp

**Feature Branch**: `027-cli-upload`

**Issue**: [#27](https://github.com/tinhonline262/c19-dubbing/issues/27)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #27. Người có nhiều bài giảng muốn tải lên hàng loạt mà không phải mở trình duyệt và canh từng tệp. Công cụ này dùng kênh LDTP nên đứt mạng thì tự nối lại và gửi tiếp.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tải video lên bằng một lệnh, đứt mạng tự gửi tiếp (Priority: P1)

Là giảng viên có 12 bài cũ, tôi tải cả thư mục bằng một lệnh rồi đi uống nước.

**Why this priority**: Đây là việc chính của công cụ dòng lệnh.

**Independent Test**: Ca thử với máy chủ giả; cắt mạng thật khi gửi tệp lớn.

**Acceptance Scenarios**:

1. **Given** đã đăng nhập, **When** chạy `c19 upload buoi-4.mp4`, **Then** video được gửi, in mã job.
2. **Given** đứt mạng ở 50%, **When** có mạng lại, **Then** tự gửi tiếp, gửi lại tối đa 2 MiB.
3. **Given** bấm Ctrl+C ở 70%, **When** chạy lại cùng lệnh, **Then** tiếp tục từ khoảng 70%.
4. **Given** khóa sai hoặc đã thu hồi, **When** chạy lệnh, **Then** báo đăng nhập lại, thoát với mã 3.

### Edge Cases

- Tệp đổi nội dung giữa hai lần chạy: gửi lại từ đầu và nói rõ.
- Gửi năm tệp, tệp thứ hai hỏng: vẫn gửi ba tệp còn lại, cuối cùng liệt kê tệp hỏng.
- Hết credit hoặc đã đủ số job chờ: báo trước khi gửi, dựa vào `GET /me` và `GET /jobs`. Độ dài video chỉ biết sau khi máy chủ tách.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tệp giữ khóa MUST chỉ chủ máy đọc được.
- **FR-002**: Khóa MUST NOT hiện trên màn hình, trong log hay trong thông báo lỗi.
- **FR-003**: Người dùng MUST xác nhận có quyền dùng video, bằng câu hỏi hoặc tùy chọn `--rights-confirmed`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc cài xong tới lúc tải được video đầu tiên trong 3 phút theo README.
- **SC-002**: Gửi 10 tệp liền nhau không lỗi.

## Assumptions

- Ngoài phạm vi: không xem tiến độ hay tải kết quả: việc đó thuộc #154.
- Ngoài phạm vi: không nhận khóa qua tham số dòng lệnh: khóa sẽ nằm trong lịch sử lệnh.
- Ngoài phạm vi: không tự cập nhật phiên bản.
- Cần xong trước: #153 (Nhận video người dùng gửi qua LDTP bằng khóa API).
