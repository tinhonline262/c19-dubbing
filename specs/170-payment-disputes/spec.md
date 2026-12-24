# Feature Specification: Trừ credit khi khách khiếu nại giao dịch, trả lại khi thắng kiện

**Feature Branch**: `170-payment-disputes`

**Issue**: [#170](https://github.com/tinhonline262/c19-dubbing/issues/170)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #170. Khách trả bằng thẻ có thể khiếu nại với ngân hàng và lấy lại tiền, dù đã dùng credit. Paddle lo phần tranh cãi với ngân hàng và báo lại kết quả; việc của C19 là giữ sổ credit khớp với tiền thật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trừ credit khi khách khiếu nại giao dịch, trả lại khi thắng kiện (Priority: P1)

Là owner, tôi không mất cả tiền lẫn credit khi có người khiếu nại.

**Why this priority**: Không xử lý thì ai cũng dùng xong rồi đòi lại tiền được.

**Independent Test**: Tự ký đủ bốn loại sự kiện theo mọi thứ tự.

**Acceptance Scenarios**:

1. **Given** đơn đã trả 300 credit, **When** Paddle báo khiếu nại, **Then** trừ 300 credit, quản trị viên thấy cảnh báo.
2. **Given** có cảnh báo rồi có khiếu nại cho cùng đơn, **When** xử lý cả hai, **Then** chỉ trừ một lần.
3. **Given** một trong hai bị đảo, cái kia còn, **When** xử lý, **Then** chưa trả lại credit.
4. **Given** mọi khiếu nại của đơn đã bị đảo, **When** xử lý, **Then** cộng lại đúng số đã trừ.

### Edge Cases

- Đơn đã hoàn tiền một phần trước đó: chỉ trừ phần còn lại.
- Sự kiện đảo ngược tới trước sự kiện khiếu nại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tổng credit bị trừ của một đơn MUST NOT vượt số credit đơn đó đã cộng.
- **FR-002**: Mỗi `adjustment` MUST ghi nhiều nhất một bút toán.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi thứ tự của bốn sự kiện đều cho cùng một số dư cuối.

## Assumptions

- Ngoài phạm vi: không tự khóa tài khoản: quản trị viên quyết.
- Ngoài phạm vi: không gửi bằng chứng cho ngân hàng từ ứng dụng.
- Cần xong trước: #101 (Cộng credit đúng một lần khi Paddle báo đã thanh toán).
- Cần xong trước: #102 (Cho quản trị viên xem đơn mua và hỏi lại Paddle).
