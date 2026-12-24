# Feature Specification: Cấp và thu hồi khóa API

**Feature Branch**: `152-api-keys`

**Issue**: [#152](https://github.com/tinhonline262/c19-dubbing/issues/152)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #152. Đăng nhập Google chỉ dùng được trong trình duyệt. Muốn tải video bằng dòng lệnh hay bằng script thì cần một khóa riêng, thu hồi được mà không ảnh hưởng tới phiên trong trình duyệt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cấp và thu hồi khóa API (Priority: P1)

Là người viết script, tôi tải video lên hằng tuần mà không phải mở trình duyệt.

**Why this priority**: CLI và mọi cách tự động hóa đều cần khóa này.

**Independent Test**: Chạy lại bảng kiểm phân quyền bằng khóa thay cho cookie.

**Acceptance Scenarios**:

1. **Given** có khóa còn hiệu lực, **When** gọi `GET /jobs`, **Then** thấy đúng các job của chủ khóa.
2. **Given** khóa vừa bị thu hồi, **When** gọi tiếp, **Then** 401 ở yêu cầu kế tiếp.
3. **Given** dùng khóa gọi `/admin/jobs` hay `POST /orders`, **When** gọi, **Then** 404 với nhóm quản trị, 403 `KEY_NOT_ALLOWED` với nhóm mua credit.
4. **Given** dùng khóa gọi `DELETE /me`, **When** gọi, **Then** 403 `KEY_NOT_ALLOWED`, tài khoản còn nguyên.
5. **Given** tài khoản bị khóa, **When** dùng khóa của người đó, **Then** 401.

### Edge Cases

- Gửi cả cookie lẫn khóa: dùng khóa, bỏ qua cookie.
- Ghi lần dùng gần nhất: tối đa một lần mỗi phút, không ghi database ở mọi yêu cầu.
- Khóa sai liên tục: 429 sau mức cấu hình.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Khóa MUST NOT lưu hay ghi log dưới dạng đọc được.
- **FR-002**: Thu hồi MUST có hiệu lực trong 1 phút ở mọi kênh, kể cả LDTP.
- **FR-003**: Khóa MUST NOT gọi được các nhóm đã liệt kê trong [`rest.md`](../../specs/047-design-docs-update/contracts/rest.md): lộ khóa thì mất video, không mất tài khoản hay tiền.
- **FR-004**: Yêu cầu dùng cookie MUST vẫn đòi mã CSRF như cũ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% đường dẫn trong bảng kiểm phân quyền đạt với cả cookie và khóa.
- **SC-002**: Kiểm khóa thêm không quá 5 ms mỗi yêu cầu.

## Assumptions

- Ngoài phạm vi: không cho khóa gọi nhóm quản trị, `/api-keys`, `/auth/…`, `DELETE /me`, mua credit hay gói tháng.
- Ngoài phạm vi: không làm nhiều mức quyền cho khóa.
- Ngoài phạm vi: không làm giao diện: việc đó thuộc #157.
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #70 (Chứng minh người này không xem được dữ liệu của người khác).
- Cần xong trước: #69 (Giới hạn dung lượng, số job và tự xóa sau 7 ngày).
