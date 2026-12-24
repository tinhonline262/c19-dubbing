# Feature Specification: Thêm tầng thương hiệu cho trang giới thiệu

**Feature Branch**: `080-web-brand-layer`

**Issue**: [#80](https://github.com/tinhonline262/c19-dubbing/issues/80)

**Created**: 2026-12-24

**Status**: Owner đã duyệt nội dung khi giao việc

**Input**: Issue #80. Trang giới thiệu trông như một dashboard kỹ thuật: chỉ có một màu nhấn, chưa có cặp phông cho tiêu đề, nút phẳng và vuông.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nhìn ra một sản phẩm, không phải một bảng điều khiển (Priority: P1)

Là người mới mở trang, tôi thấy ngay sản phẩm làm gì và nút nào cần bấm.

**Why this priority**: Đây là ấn tượng đầu tiên của người được mời.

**Independent Test**: Mở mọi trang ở 1440 px và 375 px, đo tương phản và kiểm phông đang dùng.

**Acceptance Scenarios**:

1. **Given** khách mở trang chủ, **When** trang hiện xong, **Then** tiêu đề tiếng Việt và bản tiếng Anh in nghiêng có chân thay phiên nhau tại chỗ, mỗi câu nhả từng chữ, dừng 2,5 giây rồi thu về, có từ khóa phát sáng, một cặp nút và một tấm kính trên lưới chấm.
2. **Given** khách dùng điện thoại rộng 375 px, **When** mở từng trang, **Then** không trang nào tràn ngang.
3. **Given** khách mở trang giới thiệu khác trang chủ, **When** trang hiện xong, **Then** tiêu đề nhả từng chữ một lần rồi giữ nguyên.

### Edge Cases

- Chữ tiếng Việt có dấu trong phông không có dấu: không được xảy ra.
- Trình duyệt không khúc xạ được nền: tấm kính vẫn đọc được.
- Bật "giảm chuyển động": đủ nội dung, tiêu đề hai thứ tiếng đứng yên câu dưới câu trên, câu mẫu đứng yên tới khi bấm chạy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Màu MUST lấy từ token trong `globals.css`; shader MUST dùng cùng thang màu.
- **FR-002**: Phông không có dấu tiếng Việt MUST chỉ dùng cho câu tiếng Anh.
- **FR-003**: Nút MUST giữ kiểu cũ: góc vuông, chữ mono, nút chính có vân ngang và dấu `>`.
- **FR-004**: Dashboard MUST giữ cỡ chữ, phông, viền và dáng cũ; chỉ dùng chung thang màu.
- **FR-005**: Mỗi trang MUST có nhiều nhất một `GlassPanel`.
- **FR-006**: Dữ liệu mẫu MUST ghi rõ là bài mẫu; trang MUST NOT nêu khách hàng chưa có thật.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chữ thường đạt tương phản 4,5:1, chữ lớn 3:1 trên mọi trang, không tính nút đang tắt.
- **SC-002**: Hai phông Inter tự chứa nặng dưới 100 KB.

## Assumptions

- Ngoài phạm vi: thêm 3D mới, hiệu ứng cuộn và bộ hiển thị số liệu (#81).
