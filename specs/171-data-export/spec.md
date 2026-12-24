# Feature Specification: Cho người dùng tải toàn bộ dữ liệu của mình

**Feature Branch**: `171-data-export`

**Issue**: [#171](https://github.com/tinhonline262/c19-dubbing/issues/171)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #171. Người dùng có quyền biết hệ thống đang giữ gì về họ và lấy ra được. Có chỗ tự tải thì owner không phải làm tay từng yêu cầu.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho người dùng tải toàn bộ dữ liệu của mình (Priority: P1)

Là người dùng, tôi lấy được mọi thứ của mình trước khi rời đi.

**Why this priority**: Đây là quyền của người dùng, và cho thấy C19 không giữ dữ liệu làm con tin.

**Independent Test**: Tạo tệp cho tài khoản có 20 video và so với database.

**Acceptance Scenarios**:

1. **Given** có 20 video, **When** bấm tải dữ liệu, **Then** nhận tệp có đủ 20 mục.
2. **Given** bấm lần hai trong ngày, **When** xem, **Then** được đưa tệp đã tạo.
3. **Given** mở liên kết sau 24 giờ, **When** tải, **Then** 404.

### Edge Cases

- Video bị xóa khi đang tạo tệp: bỏ qua mục đó.
- Tài khoản bị khóa: vẫn xin được qua email liên hệ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tệp MUST chỉ chủ tài khoản tải được.
- **FR-002**: Tệp MUST có đủ mọi loại dữ liệu nêu trong trang quyền riêng tư.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tài khoản 20 video: có tệp trong 1 phút.

## Assumptions

- Ngoài phạm vi: không nén lại video: chỉ liệt kê, vì người dùng tải từng video được.
- Ngoài phạm vi: không đưa dữ liệu nội bộ như điểm đo hay địa chỉ IP.
- Cần xong trước: #97 (Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
- Cần xong trước: #163 (Lưu bằng chứng người dùng đã đồng ý điều khoản).
- Cần xong trước: #99 (Tạo đơn mua credit qua Paddle sandbox).
