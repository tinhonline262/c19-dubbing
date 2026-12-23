# Feature Specification: Nhận video tải lên từng phần, đứt mạng thì gửi tiếp

**Feature Branch**: `062-chunked-upload-api`

**Issue**: [#62](https://github.com/tinhonline262/c19-dubbing/issues/62)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #62. Video có thể nặng 300 MB, trong khi lớp proxy phía trước giới hạn mỗi yêu cầu HTTP ở mức nhỏ hơn. Trình duyệt vì vậy cắt video thành phần 8 MB và gửi lần lượt; đứt mạng thì hỏi máy chủ đã nhận tới đâu rồi gửi tiếp.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nhận video tải lên từng phần, đứt mạng thì gửi tiếp (Priority: P1)

Là giảng viên dùng Wi-Fi yếu, tôi không phải tải lại từ đầu khi rớt mạng.

**Why this priority**: Tải lên là bước đầu tiên; hỏng ở đây là người dùng bỏ đi.

**Independent Test**: Gửi tệp 50 MB, cố tình bỏ ngang, rồi gửi tiếp.

**Acceptance Scenarios**:

1. **Given** tệp 20 MB, **When** gửi ba phần rồi hoàn tất, **Then** có job mới, tệp lưu trùng SHA-256.
2. **Given** đã gửi 8 MB rồi mất kết nối, **When** hỏi vị trí rồi gửi tiếp, **Then** chỉ phải gửi phần còn thiếu.
3. **Given** gửi sai vị trí, **When** gửi một phần, **Then** nhận 409 kèm vị trí đúng.
4. **Given** người B dùng mã tải lên của người A, **When** gửi một phần, **Then** nhận 404.

### Edge Cases

- Gửi nhiều hơn kích thước đã khai.
- Hai phần gửi cùng lúc cho cùng một vị trí.
- Hoàn tất khi chưa đủ byte.
- Chưa đánh dấu xác nhận quyền dùng video.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Máy chủ MUST chỉ nhận dữ liệu từ đúng vị trí đang chờ.
- **FR-002**: Máy chủ MUST từ chối tệp lớn hơn giới hạn cấu hình ngay khi tạo.
- **FR-003**: Máy chủ MUST yêu cầu người dùng xác nhận có quyền dùng video.
- **FR-004**: Tên tệp của người dùng MUST chỉ dùng làm tiêu đề, không dùng làm đường dẫn.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ngắt ở 25%, 50%, 90%: gửi lại tối đa 8 MB.
- **SC-002**: Tải 300 MB với 256 MB bộ nhớ Java.

## Assumptions

- Ngoài phạm vi: không làm giao diện web.
- Ngoài phạm vi: không kiểm nội dung video: máy xử lý làm việc đó.
- Ngoài phạm vi: không cho trình duyệt gửi thẳng vào kho tệp.
- Ngoài phạm vi: không kiểm credit: trường `durationMs` chỉ nhận rồi bỏ qua, #93 sẽ dùng.
- Cần xong trước: #34 (Lưu và đọc tệp qua một kho chung trên đĩa).
- Cần xong trước: #54 (Lưu job vào database để khởi động lại không mất).
- Cần xong trước: #33 (Đăng nhập bằng Google, chỉ cho email được mời).
