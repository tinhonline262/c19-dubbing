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

1. **Given** khách mở trang chủ, **When** trang hiện xong, **Then** tiêu đề có từ khóa phát sáng, câu tiếng Anh in nghiêng có chân, một cặp nút chấm và một tấm kính trên lưới chấm.
2. **Given** khách rê chuột hoặc dùng phím Tab tới nút kêu gọi, **When** nút được chọn, **Then** chấm phình ra và đổi sang màu nhấn.
3. **Given** khách dùng điện thoại rộng 375 px, **When** mở từng trang, **Then** không trang nào tràn ngang.

### Edge Cases

- Chữ tiếng Việt có dấu trong phông không có dấu: không được xảy ra.
- Trình duyệt không khúc xạ được nền: tấm kính vẫn đọc được.
- Bật "giảm chuyển động": đủ nội dung, câu mẫu đứng yên tới khi bấm chạy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Màu MUST lấy từ token trong `globals.css`; shader MUST dùng cùng thang màu.
- **FR-002**: Phông không có dấu tiếng Việt MUST chỉ dùng cho câu tiếng Anh.
- **FR-003**: Mọi nút kêu gọi trên trang giới thiệu MUST dùng `DotButton`.
- **FR-004**: Mỗi trang MUST có nhiều nhất một `GlassPanel`.
- **FR-005**: Dữ liệu mẫu MUST ghi rõ là bài mẫu; trang MUST NOT nêu khách hàng chưa có thật.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chữ thường đạt tương phản 4,5:1, chữ lớn 3:1 trên mọi trang, không tính nút đang tắt.
- **SC-002**: Hai phông Inter tự chứa nặng dưới 100 KB.

## Assumptions

- Ngoài phạm vi: thêm 3D mới, hiệu ứng cuộn và bộ hiển thị số liệu (#81).
