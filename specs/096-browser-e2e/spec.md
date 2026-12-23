# Feature Specification: Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR

**Feature Branch**: `096-browser-e2e`

**Issue**: [#96](https://github.com/tinhonline262/c19-dubbing/issues/96)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #96. Từng phần đều có ca thử riêng, nhưng chưa có gì kiểm cả luồng từ lúc đăng nhập tới lúc tải kết quả trong trình duyệt thật. Lỗi ở chỗ nối giữa web và máy chủ vì vậy chỉ lộ ra khi người dùng gặp.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR (Priority: P1)

Là người merge PR, tôi biết chắc luồng chính vẫn chạy trong trình duyệt thật.

**Why this priority**: Đây là ca thử duy nhất nhìn sản phẩm như người dùng nhìn.

**Independent Test**: Cố tình làm hỏng nút tải lên trên một nhánh và thấy CI đỏ.

**Acceptance Scenarios**:

1. **Given** PR làm hỏng nút tải lên, **When** CI chạy, **Then** job `e2e` thất bại, có ảnh chụp lúc hỏng.
2. **Given** PR bình thường, **When** CI chạy, **Then** cả ba kịch bản đạt.
3. **Given** máy cá nhân, **When** chạy một lệnh, **Then** cả ba kịch bản đạt mà không phải cấu hình gì thêm.

### Edge Cases

- Cổng 8080 hoặc 3000 đang bị chiếm: báo rõ.
- Máy CI chậm: vẫn đạt vì chờ theo điều kiện.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi PR MUST chạy luồng chính trong trình duyệt thật.
- **FR-002**: Bộ thử MUST chạy được trên máy cá nhân bằng một lệnh.
- **FR-003**: Issue nào thêm màn hình mới sau này MUST thêm kịch bản vào bộ thử này.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Job `e2e` xong trong 8 phút.
- **SC-002**: Chạy 20 lần liên tiếp không lần nào thất bại ngẫu nhiên.

## Assumptions

- Ngoài phạm vi: không chạy mô hình AI, không gọi Gemini, Google hay Stripe.
- Ngoài phạm vi: không so ảnh từng điểm ảnh.
- Ngoài phạm vi: không dùng thời gian chờ cố định: chờ theo điều kiện.
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
- Cần xong trước: #45 (Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng).
