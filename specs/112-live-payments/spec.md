# Feature Specification: Bật thu tiền thật

**Feature Branch**: `112-live-payments`

**Issue**: [#112](https://github.com/tinhonline262/c19-dubbing/issues/112)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #112. Mọi mảnh đã chạy ở sandbox. Issue này kiểm đủ điều kiện pháp lý, giấy phép và vận hành, rồi mới mở chế độ thu tiền thật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bật thu tiền thật (Priority: P1)

Là owner, tôi bắt đầu thu tiền mà không phải lo giấy phép, thuế hay mất dữ liệu.

**Why this priority**: Mở sớm một ngày không đáng để đổi lấy rủi ro pháp lý.

**Independent Test**: Bảng điều kiện có bằng chứng cho từng dòng.

**Acceptance Scenarios**:

1. **Given** mọi điều kiện đã đạt, **When** mua thật một gói nhỏ, **Then** giao dịch hiện trong Paddle, credit được cộng.
2. **Given** đơn thật vừa mua, **When** hoàn tiền, **Then** tiền về lại thẻ, credit bị trừ khi Paddle duyệt.
3. **Given** khóa sandbox đặt nhầm vào chế độ `live`, **When** khởi động, **Then** ứng dụng từ chối chạy.

### Edge Cases

- Đơn sandbox cũ: trang quản trị lọc được theo `mode`, và việc hỏi lại đơn không gửi mã giao dịch thử tới địa chỉ thật.
- Paddle chưa duyệt hoàn tiền: credit chỉ bị trừ khi trạng thái là `approved`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi điều kiện MUST có bằng chứng trước khi bật.
- **FR-002**: Tắt thu tiền MUST làm được trong 5 phút mà không mất đơn đang chờ.
- **FR-003**: Credit có từ đơn sandbox MUST bị xóa khỏi số dư bằng bút toán ngược trước khi mở bán.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Một giao dịch thật đi hết vòng mua và hoàn, sổ credit lệch 0.
- **SC-002**: Tắt thu tiền trong một lần diễn tập, dưới 5 phút.

## Assumptions

- Ngoài phạm vi: không mở bán khi còn một điều kiện chưa đạt.
- Ngoài phạm vi: không ghi khóa thật vào issue, PR hoặc log.
- Cần xong trước: #104 (Nghiệm thu quản trị, credit và mua thử trên production).
- Cần xong trước: #105 (Mở tài khoản Paddle thật và được duyệt bán).
- Cần xong trước: #106 (Thay mô hình chép lời bằng bản được phép dùng thương mại).
- Cần xong trước: #111 (Cho credit của gói hết hạn cuối kỳ, giữ nguyên credit mua lẻ).
- Cần xong trước: #110 (Cho khách tự đổi gói, đổi thẻ và lấy hóa đơn).
- Cần xong trước: #170 (Trừ credit khi khách khiếu nại giao dịch, trả lại khi thắng kiện).
- Cần xong trước: #171 (Cho người dùng tải toàn bộ dữ liệu của mình).
- Cần xong trước: #167 (Gửi email khi video xong, hỏng hoặc sắp bị xóa).
- Cần xong trước: #169 (Chia lượt để video dài không chặn video của người khác).
- Cần xong trước: #172 (Đo máy chủ chịu được bao nhiêu người cùng lúc).
- Cần xong trước: #173 (Viết cách xử lý sự cố và trả lời khách).
- Cần xong trước: #168 (Rà soát bảo mật trước khi mở bán).
- Cần xong trước: #204 (Đo tốc độ trên production và chặn mở bán khi chưa đạt).
