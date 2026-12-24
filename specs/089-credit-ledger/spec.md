# Feature Specification: Trừ credit theo phút video và tự hoàn khi job không xong

**Feature Branch**: `089-credit-ledger`

**Issue**: [#89](https://github.com/tinhonline262/c19-dubbing/issues/89)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #89. Mỗi video tốn máy và tốn tiền dịch, nên mỗi người chỉ được dùng một lượng nhất định. Hệ thống tính bằng credit: 1 credit là 1 phút video. Giai đoạn này tặng credit chứ không bán, nhưng sổ credit phải đúng ngay từ đầu vì sau này nó là tiền thật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trừ credit theo phút video và tự hoàn khi job không xong (Priority: P1)

Là người dùng, tôi chỉ mất credit cho video đã xong.

**Why this priority**: Sổ credit sai thì mất lòng tin, và khi thu tiền thật thì là mất tiền.

**Independent Test**: Ca thử thuần Java với sổ giả; ca thử nhiều luồng trên H2 và PostgreSQL thật.

**Acceptance Scenarios**:

1. **Given** số dư 10, video dài 4 phút 10 giây, **When** tách xong, **Then** trừ 5 credit, số dư còn 5.
2. **Given** số dư 3, video dài 5 phút, **When** tách xong, **Then** job vào `FAILED` với mã `INSUFFICIENT_CREDIT`, số dư vẫn là 3.
3. **Given** job đã trừ 5 credit, **When** job vào `FAILED`, **Then** hoàn đủ 5, lịch sử có cả hai dòng.
4. **Given** job ở `DEGRADED`, **When** bấm dịch lại rồi xong, **Then** chỉ trừ một lần.

### Edge Cases

- Khởi động lại đúng lúc vừa trừ mà chưa đổi trạng thái: chạy lại không trừ lần hai.
- Hai job tách xong cùng lúc, credit chỉ đủ cho một.
- Xóa job đã `DONE`: không hoàn.
- Video dài 1 giây: tính 1 credit.
- Job chạy dở từ trước khi có sổ credit rồi hỏng: không hoàn, vì chưa trừ.
- Tài khoản có trước khi có sổ credit: vẫn được tặng, đúng một lần.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Số dư MUST là tổng các bút toán, và bút toán MUST NOT bị sửa hay xóa.
- **FR-002**: Trừ credit cho job MUST NOT làm số dư âm, kể cả khi nhiều job trừ cùng lúc.
- **FR-003**: Mỗi job MUST bị trừ nhiều nhất một lần và hoàn nhiều nhất một lần, đúng số đã trừ.
- **FR-004**: Đơn giá và số credit tặng MUST đọc từ cấu hình.

### Key Entities

- **Bút toán**: tài khoản, loại, số credit có dấu, job hoặc đơn mua liên quan, lý do, khóa chống lặp, thời điểm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 50 lần cùng trừ 5 credit từ số dư 20: đúng 4 lần được, số dư về 0, trên cả H2 và PostgreSQL.
- **SC-002**: Chạy 1.000 job giả xong, hỏng, xóa ngẫu nhiên: tổng `CHARGE` cộng `REFUND` đúng bằng tổng credit của mọi job từng tới `DONE`, kể cả job đã xóa; job hỏng hoặc bị xóa trước khi `DONE` có tổng bằng 0.

## Assumptions

- Ngoài phạm vi: không làm API hay giao diện: việc đó thuộc #93.
- Ngoài phạm vi: không đụng tới tiền hay Paddle.
- Ngoài phạm vi: không làm credit hết hạn: để #111; lúc đó chỉ thêm một loại bút toán mới.
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #59 (Chạy một job từ đầu tới cuối bằng động cơ giả).
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
