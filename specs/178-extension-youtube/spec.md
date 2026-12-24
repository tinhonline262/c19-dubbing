# Feature Specification: Nghe tiếng Anh trên video YouTube của chính mình

**Feature Branch**: `178-extension-youtube`

**Issue**: [#178](https://github.com/tinhonline262/c19-dubbing/issues/178)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #178. Nhiều giảng viên đăng bài trên YouTube. Họ tải tệp gốc lên C19 như thường, gắn thêm mã video YouTube, và người xem có tiện ích sẽ nghe được tiếng Anh ngay trên YouTube. C19 không tải gì từ YouTube, và chưa tự kiểm được ai là chủ kênh nên cần người duyệt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghe tiếng Anh trên video YouTube của chính mình (Priority: P1)

Là giảng viên có kênh YouTube, tôi cho sinh viên nước ngoài nghe tiếng Anh mà không phải đăng lại video.

**Why this priority**: Đây là nơi có sẵn người xem.

**Independent Test**: Trang giả lập trình phát YouTube trong CI; thử tay trên kênh của nhóm.

**Acceptance Scenarios**:

1. **Given** video của nhóm đã gắn mã và được duyệt, **When** mở trên YouTube và bật tiện ích, **Then** nghe tiếng Anh khớp hình.
2. **Given** vừa gắn mã, chưa được duyệt, **When** người lạ mở video đó, **Then** tiện ích im lặng.
3. **Given** quảng cáo xen giữa, **When** chờ, **Then** tiếng Anh dừng, hết quảng cáo thì tiếp đúng chỗ.
4. **Given** video không có trong C19, **When** mở, **Then** tiện ích im lặng, không làm gì.

### Edge Cases

- YouTube đổi giao diện: tiện ích tự tắt và báo, không làm hỏng trang.
- Video YouTube dài khác tệp gốc: không phát, báo không khớp.
- Hai người cùng gắn một mã video: quản trị viên thấy cả hai và chỉ duyệt được một.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tiện ích MUST NOT tải nội dung từ YouTube.
- **FR-002**: Bản tiếng Anh MUST chỉ công khai khi chủ video gắn mã và quản trị viên đã duyệt.
- **FR-003**: `GET /dubs` MUST NOT cho biết ai là chủ video.
- **FR-004**: Quyền vào trang MUST xin riêng từng trang.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trên ba video của nhóm: p95 độ lệch dưới 200 ms.

## Assumptions

- Ngoài phạm vi: không tải video, âm thanh hay phụ đề từ YouTube.
- Ngoài phạm vi: không xin quyền vào tài khoản YouTube của ai.
- Ngoài phạm vi: không công khai bản Anh khi quản trị viên chưa duyệt.
- Cần xong trước: #177 (Tiện ích xử lý đúng bài đang làm, chưa có bản Anh và máy chủ mất kết nối).
- Cần xong trước: #149 (Nhận báo vi phạm và gỡ link chia sẻ).
