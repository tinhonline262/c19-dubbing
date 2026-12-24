# Feature Specification: Nhận video người dùng gửi qua LDTP bằng khóa API

**Feature Branch**: `153-ldtp-client-upload`

**Issue**: [#153](https://github.com/tinhonline262/c19-dubbing/issues/153)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #153. Kênh LDTP hiện chỉ mở cho máy xử lý. Công cụ dòng lệnh dùng đúng kênh này để tải video nặng: gửi lại tối đa 2 MiB khi đứt mạng, so với 8 MB trên web. Mở cho người dùng thì phải tách quyền thật rõ giữa hai loại kết nối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nhận video người dùng gửi qua LDTP bằng khóa API (Priority: P1)

Là người dùng mạng chập chờn, tôi gửi được video 300 MB mà không phải canh trình duyệt.

**Why this priority**: Đây là chỗ giao thức tự viết phục vụ trực tiếp người dùng.

**Independent Test**: Hai tài khoản, hai khóa: thử lấy tệp của nhau và giả làm máy xử lý.

**Acceptance Scenarios**:

1. **Given** khóa hợp lệ, **When** gửi video rồi tạo job, **Then** job chạy như khi tải trên web.
2. **Given** khóa của A, **When** xin tệp kết quả của B, **Then** `NOT_FOUND`.
3. **Given** vai trò `client`, **When** xin tệp của một việc đang chạy, **Then** `FORBIDDEN`.
4. **Given** khóa bị thu hồi khi đang gửi, **When** gửi tiếp, **Then** kết nối bị đóng trong 1 phút.

### Edge Cases

- Vượt dung lượng cho phép: từ chối ngay ở `UPLOAD_INIT` bằng `E40`, không đợi gửi xong.
- Tạo job hai lần từ cùng một tệp: lần hai nhận lỗi.
- Tệp gửi xong mà không phải video: job vào `FAILED` như trên web.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Token máy xử lý và khóa người dùng MUST NOT dùng thay cho nhau.
- **FR-002**: Mọi giới hạn trên web MUST áp y hệt cho kênh này.
- **FR-003**: Khóa bị thu hồi MUST làm đóng các kết nối đang mở trong 1 phút.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Gửi 300 MB, đứt ở 25%, 50%, 90%: mỗi lần gửi lại tối đa 2 MiB.
- **SC-002**: Bảng kiểm phân quyền có thêm phần LDTP và đạt.

## Assumptions

- Ngoài phạm vi: không mở cổng ra Internet: việc đó thuộc #159.
- Ngoài phạm vi: không làm công cụ dòng lệnh: việc đó thuộc #27.
- Ngoài phạm vi: không cho vai trò `client` xin việc hay tải tệp của việc.
- Cần xong trước: #152 (Cấp và thu hồi khóa API).
- Cần xong trước: #26 (Nối lại kênh LDTP sau khi đứt mạng, gửi lại không quá 2 MiB).
- Cần xong trước: #116 (Mã hóa đường truyền giữa các máy bằng TLS).
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
- Cần xong trước: #93 (Cho người dùng xem số dư credit và báo sớm khi không đủ).
