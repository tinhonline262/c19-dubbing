# Feature Specification: Tách và ghép khung của giao thức truyền tệp LDTP

**Feature Branch**: `023-ldtp-framing`

**Issue**: [#23](https://github.com/tinhonline262/c19-dubbing/issues/23)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #23. Máy điều phối và máy xử lý gửi tệp cho nhau bằng LDTP, giao thức nhóm tự thiết kế chạy trên TCP. TCP chỉ là một dòng byte không có ranh giới, nên mỗi thông điệp cần phần đầu 16 byte ghi độ dài để bên nhận biết nó kết thúc ở đâu.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tách và ghép khung của giao thức truyền tệp LDTP (Priority: P1)

Là máy xử lý, tôi nhận đủ và đúng từng thông điệp dù mạng chia nhỏ dữ liệu thế nào.

**Why this priority**: Lỗi ở lớp này làm hỏng mọi tệp mà rất khó tìm ra.

**Independent Test**: Đưa dữ liệu vào từng byte một, hoặc nhiều khung dính nhau.

**Acceptance Scenarios**:

1. **Given** một khung được gửi thành từng byte, **When** giải mã, **Then** đúng một khung, chỉ xuất hiện sau byte cuối.
2. **Given** ba khung dính liền trong một lần đọc, **When** giải mã, **Then** đủ ba khung theo đúng thứ tự.
3. **Given** một byte nội dung bị đổi, **When** giải mã, **Then** báo lỗi `BAD_CRC`.

### Edge Cases

- Khung không có nội dung.
- Độ dài ghi lớn hơn 1 MiB hoặc là số âm: báo `FRAME_TOO_LARGE` trước khi cấp phát bộ nhớ.
- Phần đầu bị cắt giữa chừng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bên nhận MUST ghép đúng khung với mọi cách chia dữ liệu.
- **FR-002**: Bên nhận MUST từ chối khung sai magic, sai version, quá lớn hoặc sai CRC, mỗi loại một mã lỗi.
- **FR-003**: Kích thước tối đa MUST đọc từ cấu hình.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 1.000 khung ngẫu nhiên, chia ngẫu nhiên, đều ghép lại đúng.
- **SC-002**: Phần đầu giả ghi độ dài 2 GB không làm bộ nhớ tăng.

## Assumptions

- Ngoài phạm vi: không dùng Netty hay Spring trong `protocol`: có ca thử chặn việc này.
- Ngoài phạm vi: không mở kết nối mạng.
- Ngoài phạm vi: không xử lý nội dung thông điệp.
