# Feature Specification: Rà soát bảo mật trước khi mở bán

**Feature Branch**: `168-security-review`

**Issue**: [#168](https://github.com/tinhonline262/c19-dubbing/issues/168)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #168. Từ lúc mở bán, hệ thống có tiền, có dữ liệu của người lạ và có địa chỉ công khai, nên sẽ có người thử phá. Rà một lượt có danh sách, trước khi họ làm việc đó.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Rà soát bảo mật trước khi mở bán (Priority: P1)

Là khách hàng, tôi đưa thẻ và bài giảng cho một hệ thống đã được kiểm kỹ.

**Why this priority**: Sửa trước khi mở bán rẻ hơn nhiều so với xin lỗi khách.

**Independent Test**: Bảng kiểm có kết quả từng dòng.

**Acceptance Scenarios**:

1. **Given** quét xong, **When** đọc kết quả, **Then** không còn lỗi mức cao hoặc nghiêm trọng chưa xử lý.
2. **Given** đổi khóa cũ, **When** dùng khóa cũ, **Then** bị từ chối ở mọi nơi.

### Edge Cases

- Công cụ báo nhầm: ghi lý do bỏ qua, có người thứ hai xem.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Lỗi mức cao và nghiêm trọng MUST được sửa trước khi mở bán.
- **FR-002**: Mọi khóa từng nằm trên máy cá nhân MUST được đổi.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Bảng kiểm đủ kết quả, không còn mục đỏ.

## Assumptions

- Ngoài phạm vi: không ghi lỗ hổng chưa vá vào issue hay PR công khai: báo theo `SECURITY.md`.
- Ngoài phạm vi: không quét hệ thống của Paddle, Google hay Cloudflare.
- Cần xong trước: #166 (Cho đăng ký không cần lời mời, chặn lấy credit tặng nhiều lần).
- Cần xong trước: #108 (Bán gói theo tháng, tự cấp credit mỗi kỳ).
- Cần xong trước: #107 (Bắt buộc quản trị viên đăng nhập bằng xác minh 2 bước).
- Cần xong trước: #109 (Chuyển database sang PostgreSQL, khôi phục được tới từng phút).
- Cần xong trước: #164 (Chuyển kho tệp sang S3 trên cloud, quay lui được).
- Cần xong trước: #201 (Nhận tiếng trước, xử lý trong lúc hình còn đang tải lên).
- Cần xong trước: #203 (Tạo thêm bản H.264 cho thiết bị không phát được HEVC).
