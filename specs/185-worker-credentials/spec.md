# Feature Specification: Cấp và thu hồi khóa riêng cho từng máy xử lý

**Feature Branch**: `185-worker-credentials`

**Issue**: [#185](https://github.com/tinhonline262/c19-dubbing/issues/185)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #185. Mọi máy xử lý đang dùng chung một token. Lộ ở một máy là phải đổi ở tất cả, và không biết máy nào đã bị lộ. Khi thuê thêm máy bên ngoài thì điều này không chấp nhận được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cấp và thu hồi khóa riêng cho từng máy xử lý (Priority: P1)

Là owner, tôi cắt được đúng một máy bị lộ khóa trong một phút.

**Why this priority**: Đây là điều kiện để thuê thêm máy ngoài.

**Independent Test**: Hai máy hai khóa, thu hồi một khóa khi đang chạy.

**Acceptance Scenarios**:

1. **Given** hai máy đang làm việc, **When** thu hồi khóa máy 1, **Then** máy 1 bị ngắt, việc của nó chuyển sang máy 2.
2. **Given** máy dùng khóa đã thu hồi, **When** nối lại, **Then** bị từ chối.
3. **Given** tạo khóa mới, **When** xem lại sau, **Then** chỉ thấy tên và phần đầu của khóa.

### Edge Cases

- Hai máy dùng chung một khóa: báo cảnh báo ở trang quản trị.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Thu hồi MUST có hiệu lực trong 1 phút ở cả gRPC và LDTP.
- **FR-002**: Mọi thao tác với khóa MUST có nhật ký.
- **FR-003**: Khóa MUST NOT lưu dạng đọc được.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Đổi khóa toàn bộ máy mà không phải dừng hệ thống.

## Assumptions

- Ngoài phạm vi: không tự động cấp khóa cho máy lạ.
- Ngoài phạm vi: không phân mức quyền giữa các máy.
- Cần xong trước: #95 (Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống).
- Cần xong trước: #116 (Mã hóa đường truyền giữa các máy bằng TLS).
