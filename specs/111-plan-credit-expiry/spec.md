# Feature Specification: Cho credit của gói hết hạn cuối kỳ, giữ nguyên credit mua lẻ

**Feature Branch**: `111-plan-credit-expiry`

**Issue**: [#111](https://github.com/tinhonline262/c19-dubbing/issues/111)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #111. Nếu credit theo tháng dồn mãi thì người dùng tích hàng nghìn phút rồi dùng một lúc, và máy không chịu nổi. Credit mua lẻ thì khác: khách đã trả tiền cho đúng số đó nên không được mất.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho credit của gói hết hạn cuối kỳ, giữ nguyên credit mua lẻ (Priority: P1)

Là khách hàng, tôi biết trước credit nào sắp mất và credit nào giữ được.

**Why this priority**: Không có luật này thì gói theo tháng thành nợ dồn không giới hạn.

**Independent Test**: Ca thử thuần Java với đồng hồ giả.

**Acceptance Scenarios**:

1. **Given** kỳ này cấp 300, đã dùng 220, có 50 mua lẻ, **When** hết kỳ, **Then** mất 80, còn 50.
2. **Given** đã dùng 320, **When** hết kỳ, **Then** không mất gì, credit mua lẻ còn 30.
3. **Given** job trừ credit trong kỳ cũ, hỏng sau khi kỳ đã đóng, **When** hoàn, **Then** hoàn đủ, phần đó không bị cho hết hạn thêm lần nữa.

### Edge Cases

- Job bắt đầu trước lúc hết kỳ và xong sau đó.
- Hệ thống tắt đúng lúc giao kỳ: khởi động lại thì ghi bù, chỉ một lần.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Credit mua lẻ MUST NOT hết hạn.
- **FR-002**: Mỗi kỳ MUST ghi nhiều nhất một bút toán hết hạn.
- **FR-003**: Người dùng MUST thấy ngày hết hạn trước ít nhất 7 ngày.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chạy 1.000 chuỗi cấp, trừ, hoàn ngẫu nhiên: số dư không bao giờ thấp hơn phần mua lẻ còn lại.

## Assumptions

- Ngoài phạm vi: không sửa bút toán cũ.
- Ngoài phạm vi: không cho credit mua lẻ hết hạn.
- Cần xong trước: #108 (Bán gói theo tháng, tự cấp credit mỗi kỳ).
