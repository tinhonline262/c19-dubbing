# Feature Specification: Nghiệm thu quản trị, credit và mua thử trên production

**Feature Branch**: `104-admin-credit-acceptance`

**Issue**: [#104](https://github.com/tinhonline262/c19-dubbing/issues/104)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #104. Đây là cổng thứ hai và là cổng cuối của Phase 1. Luồng lồng tiếng đã chạy; giờ kiểm phần vận hành: owner tự quản được người dùng và credit, và luồng mua chạy đúng với thẻ thử.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghiệm thu quản trị, credit và mua thử trên production (Priority: P1)

Là owner, tôi vận hành được sản phẩm từ trình duyệt mà không phải vào server.

**Why this priority**: Qua cổng này thì MVP mới trọn vẹn.

**Independent Test**: Bảng kết quả với bằng chứng cho từng tiêu chí.

**Acceptance Scenarios**:

1. **Given** tài khoản thường, **When** gọi mọi API quản trị, **Then** luôn nhận 404.
2. **Given** có 20 job đã xong, hỏng và bị xóa, **When** cộng sổ credit bằng tay, **Then** khớp với số dư từng người.
3. **Given** mua thử rồi hoàn tiền, **When** đối chiếu Stripe với sổ credit, **Then** khớp từng đơn.

### Edge Cases

- Khởi động lại giữa lúc một đơn đang chờ: đơn vẫn được cộng credit đúng một lần.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tiêu chí MUST có bằng chứng là số liệu hoặc ảnh chụp.
- **FR-002**: Tiêu chí không đạt MUST có issue sửa trước khi đóng Phase 1.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Owner làm hết các việc quản trị trong bảng kiểm mà không vào server lần nào.
- **SC-002**: Sổ credit lệch 0 so với các job `DONE`, các lần chỉnh và các đơn mua thử.
- **SC-003**: Người dùng thường không lấy được credit bằng thẻ thử.

## Assumptions

- Ngoài phạm vi: không bật thu tiền thật.
- Ngoài phạm vi: không ghi email người dùng hay mã giao dịch vào issue.
- Cần xong trước: #71 (Nghiệm thu luồng lồng tiếng trên production).
- Cần xong trước: #95 (Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống).
- Cần xong trước: #100 (Cho quản trị viên cộng, trừ credit kèm lý do).
- Cần xong trước: #102 (Cho quản trị viên xem đơn mua và hỏi lại Stripe).
- Cần xong trước: #97 (Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản).
- Cần xong trước: #103 (Nối Stripe chế độ thử vào staging và production).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #87 (Chặn mã lạ và chặn nhúng khung trên trang web).
- Cần xong trước: #86 (Chặn vi phạm kiến trúc ngay trong CI).
- Cần xong trước: #96 (Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR).
