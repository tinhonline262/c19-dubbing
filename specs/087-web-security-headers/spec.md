# Feature Specification: Chặn mã lạ và chặn nhúng khung trên trang web

**Feature Branch**: `087-web-security-headers`

**Issue**: [#87](https://github.com/tinhonline262/c19-dubbing/issues/87)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #87. Khi có đăng nhập và khu quản trị, một đoạn mã lạ chạy được trên trang là đủ để thao tác thay người dùng. Trình duyệt chặn được việc này nếu trang gửi kèm chính sách nội dung (CSP) và cấm trang khác nhúng mình vào khung.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chặn mã lạ và chặn nhúng khung trên trang web (Priority: P1)

Là người dùng, tôi không bị một trang lạ lừa bấm vào dashboard của mình.

**Why this priority**: Khu quản trị sắp có là nơi nhiều quyền nhất trên trang.

**Independent Test**: Chèn một script lạ vào bản build và mở bằng trình duyệt.

**Acceptance Scenarios**:

1. **Given** một trang khác nhúng `/app/` vào khung, **When** mở trang đó, **Then** trình duyệt từ chối hiện.
2. **Given** bản build bị chèn thêm một script lạ, **When** mở trang, **Then** script đó không chạy.
3. **Given** bản build bình thường, **When** mở lần lượt mọi trang, **Then** không có lỗi chính sách nào trong bảng điều khiển.

### Edge Cases

- Trang 404 và phản hồi 503 của máy điều phối cũng phải có header.
- Phụ đề và bản xem trước dùng địa chỉ `blob:`: phải được phép.
- `GlassPanel` nạp ảnh `data:` cho bộ lọc: `img-src` phải cho phép.
- Kiểu nhúng thẳng trong thẻ `style` của React vẫn phải hiện đúng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang web MUST NOT hiện được trong khung của trang khác.
- **FR-002**: Script không có trong bản build MUST NOT chạy được.
- **FR-003**: HSTS và `X-Content-Type-Options` đang có MUST giữ nguyên.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `curl -I` trên trang chủ, `/app/`, tệp tĩnh và đường dẫn sai: đều có đủ header.
- **SC-002**: Mở mọi trang mà không có lỗi CSP.

## Assumptions

- Ngoài phạm vi: không dùng `unsafe-inline` hay `unsafe-eval` cho script.
- Ngoài phạm vi: không đổi phần HTTPS và cấu hình chung của server.
