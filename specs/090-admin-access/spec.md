# Feature Specification: Mở khu quản trị chỉ quản trị viên vào được, mọi thao tác đều ghi lại

**Feature Branch**: `090-admin-access`

**Issue**: [#90](https://github.com/tinhonline262/c19-dubbing/issues/90)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #90. Owner cần một chỗ để quản lý người dùng và hệ thống mà không phải vào server. Khu này nhiều quyền hơn dashboard thường nên phải kiểm quyền ở máy chủ, bắt đăng nhập lại sau một thời gian và ghi lại ai làm gì. Issue này dựng khung và trang đầu tiên: nhật ký thao tác.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mở khu quản trị chỉ quản trị viên vào được, mọi thao tác đều ghi lại (Priority: P1)

Là owner, tôi mở khu quản trị bằng chính tài khoản Google của mình và biết ai đã làm gì.

**Why this priority**: Mọi trang quản trị khác đều nằm trong khung và lớp chặn quyền này.

**Independent Test**: Đăng nhập giả làm `a` rồi `admin` ở chế độ `dev` và gọi cùng một API quản trị.

**Acceptance Scenarios**:

1. **Given** người dùng thường, **When** gọi `GET /api/v1/admin/audit`, **Then** nhận 404, giống hệt một đường dẫn không tồn tại.
2. **Given** quản trị viên đăng nhập 9 giờ trước, **When** mở `/admin/audit/`, **Then** được đưa đi đăng nhập lại rồi về khu quản trị.
3. **Given** quản trị viên vừa đăng nhập, **When** mở `/admin/audit/`, **Then** thấy nhật ký thao tác, mới nhất trước.
4. **Given** `next` là một trang web lạ, **When** đăng nhập xong, **Then** bỏ qua địa chỉ đó và về `/app/`.

### Edge Cases

- Ghi nhật ký thất bại: thao tác của quản trị viên cũng bị hủy.
- Mở tệp tĩnh `/admin/` khi chưa đăng nhập: trang hiện ra nhưng không có dữ liệu nào.
- Dashboard thường đang mở ở thẻ khác: không làm khu quản trị được tính là đang dùng.
- Phải đăng nhập lại giữa lúc đang điền biểu mẫu: báo rõ, không gửi dở.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Quyền quản trị MUST được kiểm ở máy chủ cho mọi API quản trị.
- **FR-002**: Người không phải quản trị viên MUST NOT biết API quản trị có tồn tại hay không.
- **FR-003**: Mọi thao tác ghi của quản trị viên MUST có một dòng nhật ký: ai, việc gì, lên đối tượng nào, lúc nào.
- **FR-004**: Nhật ký MUST NOT chứa email, lời giảng hay khóa, và MUST NOT sửa hay xóa được qua API.

### Key Entities

- **Dòng nhật ký**: quản trị viên, việc đã làm, đối tượng, lý do nếu có, thời điểm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ca thử quét mọi đường dẫn `/api/v1/admin/`: người dùng thường luôn nhận 404.
- **SC-002**: Không có lời gọi API nào biến một tài khoản thành quản trị viên.

## Assumptions

- Ngoài phạm vi: không làm phân quyền nhiều mức: chỉ có hai vai trò.
- Ngoài phạm vi: không làm trang người dùng, job hay credit: các issue sau.
- Ngoài phạm vi: không dựa vào việc ẩn nút trên web để chặn quyền.
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #38 (Cho dashboard dùng dữ liệu thật và màn hình đăng nhập).
