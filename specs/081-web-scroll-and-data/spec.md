# Feature Specification: Thêm nhịp cuộn và bộ hiển thị số liệu cho trang giới thiệu

**Feature Branch**: `081-web-scroll-and-data`

**Issue**: [#81](https://github.com/tinhonline262/c19-dubbing/issues/81)

**Created**: 2026-12-24

**Status**: Owner đã duyệt nội dung khi giao việc

**Input**: Issue #81. Trang giới thiệu cuộn phẳng, và các số liệu chưa có cách trình bày chung.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Hiểu ba chặng chỉ bằng cách cuộn (Priority: P1)

Là khách mới, tôi cuộn trang và thấy video đi qua từng chặng.

**Why this priority**: Đây là phần giải thích sản phẩm làm gì.

**Independent Test**: Cuộn trang chủ ở 1440 px, 375 px và khi bật giảm chuyển động.

**Acceptance Scenarios**:

1. **Given** màn hình rộng, **When** cuộn qua phần ba chặng, **Then** tấm sau trượt lên đè tấm trước, tấm trước lùi và mờ.
2. **Given** màn hình 375 px hoặc bật giảm chuyển động, **When** cuộn, **Then** ba tấm nằm nối tiếp, đủ nội dung.
3. **Given** một nút đang bị tấm khác che, **When** dùng phím Tab quay lại nút đó, **Then** trang cuộn lùi để nút hiện ra.
4. **Given** khách mở trang bảng giá, **When** kéo thanh số phút, **Then** số chấm, số video và thời gian máy chạy đổi theo.
5. **Given** khối cấu hình, **When** bấm "Chép", **Then** nội dung vào bộ nhớ tạm và nút báo "Đã chép".

### Edge Cases

- Tiêu đề sát chân trang: vẫn sáng hết khi cuộn tới đáy.
- Trình duyệt không cho chép: nút nói rõ.
- Đổi trang: thanh tiến độ tính lại theo trang mới.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hiệu ứng cuộn MUST tắt khi người dùng bật giảm chuyển động.
- **FR-002**: Mọi điều khiển MUST dùng được bằng bàn phím và có tên cho trình đọc màn hình.
- **FR-003**: Trang bảng giá MUST NOT nêu số phút của gói khi chưa chốt.
- **FR-004**: Số ước tính MUST ghi là ước tính.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 14 trang không tràn ngang ở 375 px và đạt tương phản, không tính nút đang tắt.
- **SC-002**: Cuộn tới đáy trang: không còn tiêu đề nào mờ, ở màn cao 900 px và 1400 px.

## Assumptions

- Cần xong trước: #80.
