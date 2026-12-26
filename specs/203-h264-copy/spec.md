# Feature Specification: Tạo thêm bản H.264 cho thiết bị không phát được HEVC

**Feature Branch**: `203-h264-copy`

**Issue**: [#203](https://github.com/tinhonline262/c19-dubbing/issues/203)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #203. Video quay bằng điện thoại thường dùng HEVC và được chép nguyên để xong nhanh. Khoảng 13% thiết bị không phát được HEVC. Mã hóa lại mọi video cho nhóm nhỏ này thì ai cũng phải chờ thêm một tới hai phút, nên chỉ tạo bản H.264 khi có người cần, và làm ở phía sau.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tạo thêm bản H.264 cho thiết bị không phát được HEVC (Priority: P1)

Là sinh viên dùng máy cũ, tôi mở link là xem được, chỉ phải chờ thêm một lát.

**Why this priority**: Không có bản này thì khoảng một phần tám người xem chỉ thấy khung đen với video quay bằng điện thoại.

**Independent Test**: Chặn HEVC trong Playwright rồi mở video; đo job khác chạy song song.

**Acceptance Scenarios**:

1. **Given** máy không phát được HEVC, **When** mở video, **Then** thấy thông báo đang chuẩn bị, sau đó video phát.
2. **Given** hai người cùng mở, **When** mỗi người một máy cũ, **Then** chỉ một việc mã hóa được tạo.
3. **Given** đang mã hóa thì có video mới tải lên, **When** chờ, **Then** video mới được lồng tiếng ngay, không chờ mã hóa xong.
4. **Given** người có link xin bản H.264 của video vốn là H.264, **When** gọi API, **Then** nhận 409, không việc nào được tạo.
5. **Given** chủ sửa lời khi đang mã hóa, **When** mã hóa xong, **Then** bản đó bị bỏ, người xem không thấy lời cũ.

### Edge Cases

- Video HDR 10 bit của iPhone: chuyển về 8 bit, màu có thể nhạt hơn, chấp nhận được.
- Người xem link chia sẻ xin bản này: được, vì mỗi video chỉ tạo một lần.
- Mã hóa hỏng: báo rõ và cho tải bản gốc về.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản H.264 MUST chỉ được tạo khi có thiết bị cần, và nhiều nhất một lần cho mỗi bản kết quả.
- **FR-002**: Việc mã hóa MUST NOT chiếm chỗ của việc tách, chép lời, đọc hay ghép.
- **FR-003**: Quyền xem bản H.264 MUST giống hệt quyền xem `dubbed.mp4`.
- **FR-004**: Đường dẫn công khai MUST bị giới hạn tần suất như các đường khác của link chia sẻ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Video HEVC 1080p 5 phút: có bản H.264 trong 5 phút khi máy rảnh.
- **SC-002**: Đang mã hóa mà có job mới: job mới chậm đi không quá 20%.

## Assumptions

- Ngoài phạm vi: không tạo sẵn bản H.264 cho mọi video.
- Ngoài phạm vi: không làm nhiều mức chất lượng.
- Ngoài phạm vi: không trừ credit.
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #143 (Trang xem cho người nhận link, chạy tốt trên điện thoại).
- Cần xong trước: #169 (Chia lượt để video dài không chặn video của người khác).
- Cần xong trước: #139 (Sửa bản dịch rồi chỉ đọc lại câu vừa sửa).
