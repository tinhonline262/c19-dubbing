# Feature Specification: Sửa nội dung trang web cho khớp Phase 1

**Feature Branch**: `050-web-copy`

**Issue**: [#50](https://github.com/tinhonline262/c19-dubbing/issues/50)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #50. Trang giới thiệu đang nói tải video bằng công cụ dòng lệnh, tệp tối đa 500 MB và 35 phút. Phase 1 đổi sang tải trên web, tối đa 300 MB và 15 phút. Bảng giá chỉ để minh họa, dự án chưa bán.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sửa nội dung trang web cho khớp Phase 1 (Priority: P1)

Là giảng viên xem trang, tôi biết đúng cách dùng và giới hạn hiện tại.

**Why this priority**: Nội dung sai làm người được mời thử sai cách.

**Independent Test**: Đọc lại từng trang và tìm các con số cũ.

**Acceptance Scenarios**:

1. **Given** khách mở trang bảng giá, **When** đọc các gói, **Then** thấy rõ giá chỉ để minh họa, dùng theo lời mời.
2. **Given** khách mở trang hỏi đáp, **When** tìm cách tải video, **Then** thấy hướng dẫn tải trên web và giới hạn 300 MB, 15 phút.
3. **Given** khách mở trang bảo mật, **When** đọc phần đăng nhập, **Then** thấy đăng nhập bằng Google, không thấy mật khẩu hay BCrypt.

### Edge Cases

- Trang "Cách hoạt động" vẫn đúng khi mô tả giao thức nội bộ giữa các máy: giữ lại phần đó.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang web MUST ghi giới hạn 300 MB và 15 phút ở mọi nơi có nhắc giới hạn.
- **FR-002**: Trang web MUST nói rõ chưa bán và chỉ dùng theo lời mời.
- **FR-003**: Trang bảo mật MUST mô tả đúng cách đăng nhập đang dùng.
- **FR-004**: Giới hạn MUST được khai báo ở đúng một chỗ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Không còn "500 MB", "35 phút", "BCrypt" hay hướng dẫn tải bằng dòng lệnh trên các trang công khai.
- **SC-002**: Đổi giới hạn ở một tệp thì mọi trang đổi theo.

## Assumptions

- Ngoài phạm vi: không đổi bố cục, màu hay hiệu ứng.
- Ngoài phạm vi: không sửa hộp thoại tải video trong dashboard: việc đó thuộc #45.
- Ngoài phạm vi: không sửa trang lộ trình.
