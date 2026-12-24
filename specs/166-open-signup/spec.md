# Feature Specification: Cho đăng ký không cần lời mời, chặn lấy credit tặng nhiều lần

**Feature Branch**: `166-open-signup`

**Issue**: [#166](https://github.com/tinhonline262/c19-dubbing/issues/166)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #166. Bán hàng thì người lạ phải tự đăng ký được. Nhưng mỗi tài khoản mới được tặng 60 credit, tức 60 phút máy chạy miễn phí. Hiện xóa tài khoản sẽ xóa luôn dấu vết, nên ai cũng xóa rồi đăng ký lại để lấy tiếp được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho đăng ký không cần lời mời, chặn lấy credit tặng nhiều lần (Priority: P1)

Là người mới biết tới C19, tôi đăng nhập là dùng thử được ngay.

**Why this priority**: Không mở đăng ký thì không có khách để bán.

**Independent Test**: Đăng ký, xóa tài khoản, đăng ký lại bằng cùng tài khoản Google.

**Acceptance Scenarios**:

1. **Given** chế độ `open`, **When** người lạ đăng nhập lần đầu, **Then** có tài khoản và 60 credit.
2. **Given** xóa tài khoản rồi đăng ký lại, **When** đăng nhập, **Then** dùng được nhưng không có thêm credit tặng.
3. **Given** đã đủ số đăng ký của ngày, **When** người mới đăng nhập, **Then** được xếp vào danh sách chờ, có thông báo rõ.
4. **Given** quản trị viên đóng đăng ký, **When** người mới đăng nhập, **Then** nhận thông báo như thời theo lời mời.

### Edge Cases

- Hai lần đăng ký cùng lúc của một người: chỉ một lần tặng.
- Đổi khóa băm: phải giữ khóa cũ để so.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi tài khoản Google MUST nhận credit tặng nhiều nhất một lần.
- **FR-002**: Mã băm MUST NOT dò ngược ra `sub` nếu không có khóa trên server.
- **FR-003**: Đóng đăng ký MUST có hiệu lực ngay, không cần khởi động lại.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Xóa và đăng ký lại 5 lần: tổng credit tặng vẫn là 60.

## Assumptions

- Ngoài phạm vi: không thêm cách đăng nhập khác Google.
- Ngoài phạm vi: không thu số điện thoại.
- Ngoài phạm vi: không dùng dịch vụ chấm điểm người dùng của bên thứ ba.
- Cần xong trước: #163 (Lưu bằng chứng người dùng đã đồng ý điều khoản).
- Cần xong trước: #94 (Cho quản trị viên mời, khóa và mở lại tài khoản).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
