# Feature Specification: Cho mua credit qua Stripe ở chế độ thử

**Feature Branch**: `099-stripe-checkout`

**Issue**: [#99](https://github.com/tinhonline262/c19-dubbing/issues/99)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #99. Sau này sản phẩm sẽ thu tiền, nên cần có sẵn luồng mua credit. Phase 1 chỉ chạy ở chế độ thử của Stripe: dùng thẻ giả, không có tiền thật. Stripe không nhận doanh nghiệp đăng ký ở Việt Nam, nên phần gọi Stripe phải nằm sau một interface để sau này đổi được sang cổng khác.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho mua credit qua Stripe ở chế độ thử (Priority: P1)

Là owner, tôi đi hết được luồng mua credit bằng thẻ thử trước khi bán thật.

**Why this priority**: Luồng tiền phải chạy thử đủ lâu trước khi có tiền thật đi qua.

**Independent Test**: Ca thử với máy chủ Stripe giả; thử tay với khóa sandbox và thẻ `4242 4242 4242 4242`.

**Acceptance Scenarios**:

1. **Given** chế độ `test`, người gọi được phép mua, **When** bấm mua một gói, **Then** được đưa sang trang thanh toán của Stripe, đơn ở `PENDING`.
2. **Given** chế độ `disabled`, **When** mở trang Credit, **Then** không có nút mua; gọi thẳng `POST /orders` nhận 503 `PAYMENT_UNAVAILABLE`.
3. **Given** chế độ `test`, `test-buyers` là `admins`, **When** người dùng thường mở trang Credit, **Then** không thấy nút mua.
4. **Given** khóa bắt đầu bằng `sk_live_`, **When** khởi động, **Then** ứng dụng từ chối chạy và nói rõ lý do.

### Edge Cases

- Stripe không trả lời: báo thử lại sau, không để lại đơn dở không có trang thanh toán.
- Bấm mua hai lần: thành hai đơn, chỉ đơn đã trả tiền mới có credit.
- Người dùng bỏ ngang trang thanh toán: đơn hết hạn.
- Giá trong cấu hình đổi khi đơn đang chờ: đơn giữ giá lúc tạo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Ứng dụng MUST NOT nhận, lưu hay ghi log dữ liệu thẻ.
- **FR-002**: Giá và số credit MUST lấy ở máy chủ, không lấy từ trình duyệt.
- **FR-003**: Phase 1 MUST NOT có cách nào thu tiền thật.
- **FR-004**: Đổi cổng thanh toán MUST chỉ cần một lớp mới và một mục cấu hình.

### Key Entities

- **Đơn mua**: tài khoản, gói, số credit, số tiền, loại tiền, trạng thái, mã giao dịch của cổng thanh toán.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Với khóa sandbox, đi từ trang Credit tới trang Stripe rồi quay về được.
- **SC-002**: Bộ ca thử hợp đồng của `PaymentGateway` đạt trên bản Stripe (với máy chủ giả) và bản giả.

## Assumptions

- Ngoài phạm vi: không nhận số thẻ trong ứng dụng: người dùng nhập trên trang của Stripe.
- Ngoài phạm vi: không cộng credit khi trình duyệt quay về: việc đó thuộc #101.
- Ngoài phạm vi: không làm gói theo tháng, thuế hay hóa đơn: để Phase 5.
- Ngoài phạm vi: không thêm cách nào để bật thu tiền thật.
- Cần xong trước: #93 (Cho người dùng xem số dư credit và báo sớm khi không đủ).
