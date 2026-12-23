# Feature Specification: Cho dashboard dùng dữ liệu thật và màn hình đăng nhập

**Feature Branch**: `038-dashboard-live-data`

**Issue**: [#38](https://github.com/tinhonline262/c19-dubbing/issues/38)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #38. Dashboard ở `/app/` đang chạy bằng dữ liệu mẫu trong trình duyệt. Issue này nối nó với API thật, thêm màn hình đăng nhập, và vẫn giữ bản mẫu cho khách xem thử.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho dashboard dùng dữ liệu thật và màn hình đăng nhập (Priority: P1)

Là giảng viên đã đăng nhập, tôi thấy đúng video của mình và tiến độ tự chạy.

**Why this priority**: Đây là màn hình chính của sản phẩm.

**Independent Test**: Ca thử với `fetch` giả; sau đó chạy cùng máy điều phối ở chế độ `dev`.

**Acceptance Scenarios**:

1. **Given** chưa đăng nhập, **When** mở `/app/`, **Then** thấy màn hình đăng nhập và liên kết xem mẫu.
2. **Given** đã đăng nhập, có 2 job, **When** mở `/app/`, **Then** thấy đúng 2 job, tiến độ tự cập nhật.
3. **Given** email chưa được mời, **When** đăng nhập xong, **Then** thấy thông báo chưa được mời và cách liên hệ.
4. **Given** máy chủ không trả lời, **When** mở `/app/`, **Then** thấy thông báo mất kết nối và nút thử lại.

### Edge Cases

- Chưa có video nào: màn hình trống có nút tải lên.
- Phiên hết hạn khi đang xem.
- Rớt mạng: `EventSource` tự nối lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Dashboard MUST NOT trộn dữ liệu mẫu với dữ liệu thật.
- **FR-002**: Bản xem mẫu MUST ghi rõ là dữ liệu mẫu.
- **FR-003**: Khi dùng dữ liệu thật, dashboard MUST NOT hiện mục hay nút nào chưa hoạt động.
- **FR-004**: Trang MUST vẫn xuất được thành tệp tĩnh.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc mở trang tới lúc thấy danh sách dưới 2 giây trên mạng thường.
- **SC-002**: Bốn trạng thái: chưa đăng nhập, trống, có dữ liệu, mất kết nối đều có ảnh chụp trong PR.

## Assumptions

- Ngoài phạm vi: không sửa `UploadDialog`: việc đó thuộc #45.
- Ngoài phạm vi: không viết phần máy chủ.
- Ngoài phạm vi: không làm các mục đang ẩn: việc đó thuộc #93, #97, #98 và #95.
- Ngoài phạm vi: không giữ token trong `localStorage`: phiên nằm trong cookie.
