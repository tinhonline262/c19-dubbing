# Feature Specification: Tạo và thu hồi link chia sẻ chỉ xem

**Feature Branch**: `140-share-link`

**Issue**: [#140](https://github.com/tinhonline262/c19-dubbing/issues/140)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #140. Người dạy làm video để người khác xem, nhưng hiện chỉ có chủ tài khoản mở được. Cần một link gửi được cho sinh viên không có tài khoản, và thu hồi được ngay khi gửi nhầm.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tạo và thu hồi link chia sẻ chỉ xem (Priority: P1)

Là giảng viên, tôi gửi một link cho cả lớp và tắt được nó khi cần.

**Why this priority**: Đây là cách người dùng mới biết tới sản phẩm, và là cổng của Phase 3.

**Independent Test**: Gọi mọi đường dẫn bằng mã đúng, mã sai, mã đã thu hồi.

**Acceptance Scenarios**:

1. **Given** link còn hạn, **When** người lạ mở, **Then** xem được video và phụ đề, không thấy email của chủ.
2. **Given** chủ thu hồi link, **When** người đang xem tải mảnh kế tiếp, **Then** nhận 404 ngay.
3. **Given** chủ tắt cho tải về, **When** người nhận gọi tệp với `?download=1`, **Then** 404, còn phát trong trang vẫn chạy.
4. **Given** thử 100 mã ngẫu nhiên trong một phút, **When** gọi tiếp, **Then** 429 `RATE_LIMITED`.

### Edge Cases

- Video bị xóa hoặc hết hạn: link nhận 404.
- Tài khoản của chủ bị khóa: mọi link của người đó ngừng chạy.
- Một video có nhiều link: thu hồi từng link riêng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mã trong link MUST có ít nhất 256 bit ngẫu nhiên và MUST NOT lưu dạng đọc được.
- **FR-002**: Thu hồi MUST có hiệu lực ở yêu cầu kế tiếp, kể cả với tệp đang tải dở theo từng phần.
- **FR-003**: Mã MUST NOT vào log của ứng dụng hay của Nginx.
- **FR-004**: Phản hồi MUST có `X-Robots-Tag: noindex` và `Referrer-Policy: no-referrer`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Thu hồi có hiệu lực trong 1 giây.
- **SC-002**: 100% đường dẫn công khai mới có trong bảng kiểm phân quyền.

## Assumptions

- Ngoài phạm vi: không làm trang xem: việc đó thuộc #143.
- Ngoài phạm vi: không cho người nhận link sửa, xóa hay thấy email của chủ.
- Ngoài phạm vi: không làm link đặt mật khẩu.
- Ngoài phạm vi: không chặn sao chép: ai xem được thì ghi lại được, tắt tải về chỉ là bỏ nút tải và đường tải trực tiếp.
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
- Cần xong trước: #70 (Chứng minh người này không xem được dữ liệu của người khác).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #69 (Giới hạn dung lượng, số job và tự xóa sau 7 ngày).
