# Feature Specification: Mã hóa đường truyền giữa các máy bằng TLS

**Feature Branch**: `116-transport-tls`

**Issue**: [#116](https://github.com/tinhonline262/c19-dubbing/issues/116)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #116. Ở Phase 1 hai máy nằm trong cùng mạng Docker nên chưa cần mã hóa. Khi máy xử lý nằm ở laptop khác, video, lời giảng và token đi qua mạng chung, ai bắt gói cũng đọc được. Báo cáo lại cần ảnh Wireshark thấy rõ khung, nên có thêm một cổng không mã hóa chỉ mở trong phòng đo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mã hóa đường truyền giữa các máy bằng TLS (Priority: P1)

Là giảng viên, tôi yên tâm là bài giảng không bị người cùng mạng Wi-Fi đọc được.

**Why this priority**: Đưa máy xử lý ra máy khác mà không mã hóa là lộ dữ liệu và lộ token.

**Independent Test**: Ca thử tự sinh chứng chỉ; bắt gói bằng Wireshark ở hai cổng.

**Acceptance Scenarios**:

1. **Given** máy xử lý có đúng CA, **When** nối tới máy điều phối, **Then** đăng ký, xin việc và tải tệp chạy như cũ.
2. **Given** chứng chỉ do CA khác ký, hoặc sai tên máy, **When** nối, **Then** bị từ chối, log nói rõ lý do.
3. **Given** bắt gói ở cổng 9000, **When** mở bằng Wireshark, **Then** không đọc được token hay lời giảng.
4. **Given** hồ sơ `lab` không bật, **When** quét cổng 9001, **Then** cổng đóng.

### Edge Cases

- Chứng chỉ hết hạn: máy xử lý báo rõ, không thử lại mãi.
- Đồng hồ laptop lệch: báo đúng là chứng chỉ chưa có hiệu lực.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Giữa hai máy khác nhau, LDTP và gRPC MUST chạy qua TLS 1.2 trở lên.
- **FR-002**: Máy xử lý MUST kiểm chuỗi chứng chỉ và tên máy.
- **FR-003**: Cổng không mã hóa MUST chỉ mở khi bật hồ sơ `lab`.
- **FR-004**: Chứng chỉ và khóa MUST NOT nằm trong repo hay ảnh Docker.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tải tệp 94 MB qua TLS không chậm hơn quá 20% so với cổng `lab` trên cùng máy.
- **SC-002**: Làm theo `docs/lab.md`, nối được máy thứ hai trong 10 phút.

## Assumptions

- Ngoài phạm vi: không tự viết phần mã hóa: dùng TLS có sẵn của Java và Netty.
- Ngoài phạm vi: không có tùy chọn nào tắt việc kiểm chứng chỉ ở máy xử lý.
- Ngoài phạm vi: không bắt buộc TLS trong `compose.dev.yml`.
- Ngoài phạm vi: không commit chứng chỉ hay khóa.
- Cần xong trước: #25 (Cho máy xử lý gửi kết quả về máy điều phối qua LDTP).
- Cần xong trước: #61 (Cho máy xử lý xin việc và báo kết quả qua gRPC).
