# Feature Specification: Bật thu tiền thật

**Feature Branch**: `112-live-payments`

**Issue**: [#112](https://github.com/tinhonline262/c19-dubbing/issues/112)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #112. Mọi mảnh đã chạy ở chế độ thử. Issue này kiểm đủ điều kiện pháp lý, giấy phép và vận hành, rồi mới mở chế độ thu tiền thật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bật thu tiền thật (Priority: P1)

Là owner, tôi bắt đầu thu tiền mà không phải lo giấy phép, thuế hay mất dữ liệu.

**Why this priority**: Mở sớm một ngày không đáng để đổi lấy rủi ro pháp lý.

**Independent Test**: Bảng điều kiện có bằng chứng cho từng dòng.

**Acceptance Scenarios**:

1. **Given** mọi điều kiện đã đạt, **When** mua thật một gói nhỏ, **Then** tiền vào tài khoản, credit được cộng.
2. **Given** đơn thật vừa mua, **When** hoàn tiền, **Then** tiền về lại thẻ, credit bị trừ.
3. **Given** khóa thử đặt nhầm vào chế độ `live`, **When** khởi động, **Then** ứng dụng từ chối chạy.

### Edge Cases

- Đơn thử cũ: không lẫn với đơn thật trong sổ và trong báo cáo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi điều kiện MUST có bằng chứng trước khi bật.
- **FR-002**: Tắt thu tiền MUST làm được trong 5 phút mà không mất đơn đang chờ.
- **FR-003**: Credit có từ đơn thử MUST bị xóa khỏi số dư bằng bút toán ngược trước khi mở bán.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Một giao dịch thật đi hết vòng mua và hoàn, sổ credit lệch 0.
- **SC-002**: Tắt thu tiền trong một lần diễn tập, dưới 5 phút.

## Assumptions

- Ngoài phạm vi: không mở bán khi còn một điều kiện chưa đạt.
- Ngoài phạm vi: không ghi khóa thật vào issue, PR hoặc log.
- Cần xong trước: #104 (Nghiệm thu quản trị, credit và mua thử trên production).
- Cần xong trước: #106 (Thay mô hình chép lời bằng bản được phép dùng thương mại).
- Cần xong trước: #109 (Chuyển database sang PostgreSQL, khôi phục được tới từng phút).
- Cần xong trước: #111 (Cho credit của gói hết hạn cuối kỳ, giữ nguyên credit mua lẻ).
- Cần xong trước: #110 (Cho khách tự đổi gói, đổi thẻ và lấy hóa đơn).
- Cần xong trước: #107 (Bắt buộc quản trị viên đăng nhập bằng xác minh 2 bước).
