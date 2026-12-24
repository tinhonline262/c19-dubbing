# Feature Specification: Tạo đơn mua credit qua Paddle sandbox

**Feature Branch**: `099-paddle-orders`

**Issue**: [#99](https://github.com/tinhonline262/c19-dubbing/issues/99)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #99. Sản phẩm sẽ thu tiền qua Paddle, nên cần có sẵn luồng mua credit. Phase 1B chỉ chạy ở sandbox của Paddle: dùng thẻ giả, không có tiền thật. Paddle không có thư viện Java, nên phần này gọi thẳng HTTP và nằm sau một interface. Issue này làm phần máy chủ: tạo đơn và tạo giao dịch bên Paddle.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tạo đơn mua credit qua Paddle sandbox (Priority: P1)

Là owner, tôi có một đơn mua khớp với đúng một giao dịch bên Paddle.

**Why this priority**: Luồng tiền phải chạy thử đủ lâu trước khi có tiền thật đi qua.

**Independent Test**: Ca thử với máy chủ Paddle giả; thử tay với khóa sandbox.

**Acceptance Scenarios**:

1. **Given** chế độ `sandbox`, người gọi được phép mua, **When** gọi `POST /orders`, **Then** nhận `checkoutUrl` có `_ptxn`, đơn ở `PENDING` và có `gateway_ref`.
2. **Given** chế độ `disabled`, **When** gọi `POST /orders`, **Then** nhận 503 `PAYMENT_UNAVAILABLE`.
3. **Given** chế độ `sandbox`, `sandbox-buyers` là `admins`, **When** người dùng thường gọi `GET /credits/packs`, **Then** `packs` rỗng.
4. **Given** chế độ `sandbox`, `sandbox-buyers` là `admins`, **When** người dùng thường gọi thẳng `POST /orders`, **Then** 503 `PAYMENT_UNAVAILABLE`, không có đơn nào được tạo.
5. **Given** chế độ `sandbox`, khóa API không chứa `_sdbx`, **When** khởi động, **Then** ứng dụng từ chối chạy và nói rõ lý do.

### Edge Cases

- Paddle không trả lời hoặc trả 429: báo thử lại sau, không để lại đơn thiếu mã giao dịch.
- Bấm mua hai lần: thành hai đơn, chỉ đơn đã trả tiền mới có credit.
- Giá trong cấu hình đổi khi đơn đang chờ: đơn giữ giá lúc tạo.
- Đơn quá 24 giờ chưa trả: chuyển sang `EXPIRED`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Ứng dụng MUST NOT nhận, lưu hay ghi log dữ liệu thẻ.
- **FR-002**: Giá và số credit MUST lấy ở máy chủ, không lấy từ trình duyệt.
- **FR-003**: `POST /orders` MUST kiểm `sandbox-buyers` ở máy chủ: thẻ thử là công khai, chỉ ẩn nút mua thì ai cũng tự lấy được credit.
- **FR-004**: Mỗi đơn MUST ghi `mode` lúc tạo, để sau này tách được đơn thử khỏi đơn thật.
- **FR-005**: Trước Phase 5 MUST NOT có cách nào thu tiền thật.
- **FR-006**: Đổi cổng thanh toán MUST chỉ cần một lớp mới và một mục cấu hình.
- **FR-007**: Khóa API của Paddle MUST NOT vào log, phản hồi API hay trình duyệt.

### Key Entities

- **Đơn mua**: tài khoản, gói, số credit, đơn giá, loại tiền, trạng thái, mã giao dịch của Paddle.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Với khóa sandbox, đơn vừa tạo hiện đúng giá trong trang quản lý của Paddle.
- **SC-002**: Bộ ca thử hợp đồng của `PaymentGateway` đạt trên bản Paddle (với máy chủ giả) và bản giả.

## Assumptions

- Ngoài phạm vi: không làm giao diện: việc đó thuộc #138.
- Ngoài phạm vi: không cộng credit: việc đó thuộc #101.
- Ngoài phạm vi: không làm gói theo tháng: để #108.
- Ngoài phạm vi: không thêm cách nào để bật thu tiền thật.
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
