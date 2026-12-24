# Feature Specification: Nghiệm thu luồng lồng tiếng trên production

**Feature Branch**: `071-phase-1-acceptance`

**Issue**: [#71](https://github.com/tinhonline262/c19-dubbing/issues/71)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #71. Đây là cổng của Phase 1. Phần quản trị và credit có cổng riêng ở #104 và không chặn Phase 2. Owner đưa bản đầu tiên lên production, chạy thử với video thật và chỉ mời người dùng khi mọi tiêu chí đạt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghiệm thu luồng lồng tiếng trên production (Priority: P1)

Là giảng viên được mời, tôi tự tải video lên và nhận bản tiếng Anh mà không cần ai giúp.

**Why this priority**: Phase 2 chỉ bắt đầu khi luồng lõi chạy thật.

**Independent Test**: Bảng kết quả với bằng chứng cho từng tiêu chí.

**Acceptance Scenarios**:

1. **Given** 10 video 5 phút, **When** chạy lần lượt, **Then** ít nhất 9 video xong mà không cần can thiệp.
2. **Given** người ngoài danh sách mời, **When** đăng nhập, **Then** không vào được.
3. **Given** khởi động lại giữa chừng, **When** chờ, **Then** không mất job nào, không ai bị đăng xuất.
4. **Given** máy xử lý duy nhất bị tắt, **When** chờ, **Then** owner nhận được cảnh báo.

### Edge Cases

- Video có nhạc nền, có nhiều người nói: ghi nhận kết quả, không tính là lỗi.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tiêu chí MUST có bằng chứng là số liệu hoặc ảnh chụp.
- **FR-002**: Tiêu chí không đạt MUST có issue sửa trước khi mời người dùng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ít nhất 9 trên 10 video xong mà không cần can thiệp.
- **SC-002**: Bốn ca chống lái LLM đạt.
- **SC-003**: Khôi phục database trong 30 phút.
- **SC-004**: Tắt máy xử lý duy nhất: owner nhận cảnh báo trong 10 phút.
- **SC-005**: Ít nhất 2 giảng viên tự dùng được mà không cần trợ giúp.

## Assumptions

- Ngoài phạm vi: không mời rộng trước khi mọi tiêu chí đạt.
- Ngoài phạm vi: không ghi nội dung bài giảng hay email người dùng vào issue.
- Cần xong trước: #22 (Đo độ chính xác chép lời và tốc độ xử lý trên giọng người thật).
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
- Cần xong trước: #68 (Tiếp tục job đang chạy sau khi máy điều phối khởi động lại).
- Cần xong trước: #45 (Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng).
- Cần xong trước: #69 (Giới hạn dung lượng, số job và tự xóa sau 7 ngày).
- Cần xong trước: #70 (Chứng minh người này không xem được dữ liệu của người khác).
- Cần xong trước: #67 (Đưa bản sao lưu ra máy khác và diễn tập khôi phục).
- Cần xong trước: #58 (Lưu tệp vào kho S3 tự chạy (SeaweedFS)).
- Cần xong trước: #46 (Báo lỗi thật về Sentry khi phát triển).
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #85 (Thêm trang Điều khoản sử dụng và Quyền riêng tư).
- Cần xong trước: #92 (Cho biết hệ thống còn nhận việc được hay không).
- Cần xong trước: #91 (Dừng dịch khi chạm trần chi phí LLM của tháng).
- Cần xong trước: #50 (Sửa nội dung trang web cho khớp Phase 1).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
