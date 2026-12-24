# Feature Specification: Mở cổng LDTP trên production cho công cụ dòng lệnh

**Feature Branch**: `159-public-ldtp-port`

**Issue**: [#159](https://github.com/tinhonline262/c19-dubbing/issues/159)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #159. Lớp proxy phía trước chỉ chuyển HTTP, không chuyển cổng của LDTP. Muốn công cụ dòng lệnh dùng được từ nhà thì phải có một tên miền đi thẳng tới server, kèm TLS và giới hạn kết nối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mở cổng LDTP trên production cho công cụ dòng lệnh (Priority: P1)

Là người dùng, tôi tải video từ nhà bằng công cụ dòng lệnh.

**Why this priority**: Không mở cổng thì công cụ chỉ chạy được trong mạng của nhóm.

**Independent Test**: Gửi từ mạng di động.

**Acceptance Scenarios**:

1. **Given** máy ở mạng ngoài, **When** gửi video bằng CLI, **Then** thành công qua TLS.
2. **Given** một IP mở quá số kết nối cho phép, **When** mở thêm, **Then** bị từ chối.
3. **Given** quét cổng từ ngoài, **When** xem kết quả, **Then** chỉ thấy cổng web và cổng 9000.

### Edge Cases

- Chứng chỉ gia hạn: máy điều phối nạp lại mà không phải khởi động lại, hoặc có lịch khởi động lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cổng công khai MUST chỉ nhận kết nối TLS.
- **FR-002**: Chứng chỉ MUST tự gia hạn trước khi hết hạn 14 ngày.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Gửi 300 MB từ mạng di động, ngắt một lần: xong, gửi lại tối đa 2 MiB.

## Assumptions

- Ngoài phạm vi: không mở cổng gRPC 9090 hay cổng `lab` 9001.
- Ngoài phạm vi: không ghi địa chỉ IP của server vào issue hay repo.
- Cần xong trước: #153 (Nhận video người dùng gửi qua LDTP bằng khóa API).
- Cần xong trước: #21 (Bật tự động đưa bản mới lên staging).
