# Feature Specification: Chuyển database sang PostgreSQL, khôi phục được tới từng phút

**Feature Branch**: `109-postgres-migration`

**Issue**: [#109](https://github.com/tinhonline262/c19-dubbing/issues/109)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #109. H2 chỉ sao lưu mỗi ngày một lần, nên hỏng đĩa là mất tới 24 giờ dữ liệu. Khi credit là tiền thật thì mất như vậy không chấp nhận được. PostgreSQL ghi lại mọi thay đổi liên tục nên khôi phục được tới từng phút.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chuyển database sang PostgreSQL, khôi phục được tới từng phút (Priority: P1)

Là khách đã trả tiền, tôi không mất credit khi máy chủ hỏng.

**Why this priority**: Không có khôi phục từng phút thì chưa được thu tiền.

**Independent Test**: Chuyển một database H2 có dữ liệu thử, so tổng, rồi khôi phục về một thời điểm giữa chừng.

**Acceptance Scenarios**:

1. **Given** database H2 có 1.000 job và 5.000 bút toán, **When** chạy công cụ chuyển, **Then** số dòng và tổng credit bằng nhau.
2. **Given** PostgreSQL hỏng lúc 10:07, **When** khôi phục, **Then** dữ liệu có đủ tới 10:02 hoặc muộn hơn.
3. **Given** mất cả máy chạy PostgreSQL, **When** khôi phục ở máy khác, **Then** mất tối đa 5 phút dữ liệu.
4. **Given** bản sao lưu gần nhất quá 26 giờ, **When** gọi `GET /status`, **Then** 503, như thời dùng H2.
5. **Given** chuyển xong thấy lỗi trong giờ đầu, **When** quay lui, **Then** hệ thống chạy lại bằng H2 với dữ liệu lúc bắt đầu chuyển.

### Edge Cases

- Có job đang chạy lúc chuyển: dừng nhận việc trước, chuyển, rồi mở lại.
- Cột thời gian: múi giờ phải giữ nguyên.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Sau khi chuyển, số dòng của mọi bảng và tổng bút toán MUST bằng trước khi chuyển.
- **FR-002**: Hệ thống MUST khôi phục được về một thời điểm bất kỳ trong 7 ngày gần nhất, mất tối đa 5 phút dữ liệu.
- **FR-003**: Cách quay lui MUST được diễn tập trước khi chuyển ở production.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Thời gian ngừng nhận việc khi chuyển dưới 15 phút.
- **SC-002**: Mọi ca thử hợp đồng đạt trên PostgreSQL trong CI.

## Assumptions

- Ngoài phạm vi: không làm nhiều máy điều phối: việc đó bắt đầu ở #180.
- Ngoài phạm vi: không ghi song song vào hai database.
- Ngoài phạm vi: phần chạy trên server do owner làm.
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
- Cần xong trước: #101 (Cộng credit đúng một lần khi Paddle báo đã thanh toán).
- Cần xong trước: #67 (Đưa bản sao lưu ra máy khác và diễn tập khôi phục).
- Cần xong trước: #92 (Cho biết hệ thống còn nhận việc được hay không).
- Cần xong trước: #95 (Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống).
