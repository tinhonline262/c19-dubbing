# Feature Specification: Chặn PR làm hỏng hợp đồng gRPC đang dùng

**Feature Branch**: `123-proto-breaking-check`

**Issue**: [#123](https://github.com/tinhonline262/c19-dubbing/issues/123)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #123. Máy điều phối và máy xử lý không nâng cấp cùng lúc, nhất là khi máy xử lý nằm ở máy khác. Đổi kiểu hay dùng lại số của một trường trong `.proto` thì bản cũ đọc sai mà không báo lỗi gì. Công cụ `buf` so `.proto` của PR với `main` và chặn thay đổi kiểu này.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chặn PR làm hỏng hợp đồng gRPC đang dùng (Priority: P1)

Là người vận hành, tôi nâng cấp máy điều phối trước mà máy xử lý bản cũ vẫn chạy.

**Why this priority**: Lỗi lệch hợp đồng chỉ lộ ra khi đã chạy thật, và rất khó tìm.

**Independent Test**: Mở một PR thử xóa một trường và thấy CI đỏ.

**Acceptance Scenarios**:

1. **Given** PR đổi kiểu của một trường đang có, **When** CI chạy, **Then** thất bại, nêu đúng trường.
2. **Given** PR thêm trường mới, **When** CI chạy, **Then** đạt.
3. **Given** PR xóa trường và giữ chỗ bằng `reserved`, **When** CI chạy, **Then** đạt.

### Edge Cases

- PR từ bản fork: không cần khóa nào vẫn chạy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: PR làm hỏng tương thích MUST NOT merge được.
- **FR-002**: Kiểm tra MUST chạy được trên máy cá nhân bằng một lệnh.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Một PR thử xóa trường mà không giữ chỗ bị chặn.
- **SC-002**: Thời gian CI tăng dưới 1 phút.

## Assumptions

- Ngoài phạm vi: không đổi nội dung `.proto`.
- Ngoài phạm vi: không chạy `buf lint` hay `buf format`: bộ luật mặc định đòi đặt tên khác với tệp đang dùng, và `buf-action` tự bật cả hai nên phải tắt.
- Ngoài phạm vi: không dùng dịch vụ lưu trữ của Buf, không cần tài khoản.
- Cần xong trước: #55 (Sinh mã gRPC cho kênh phân việc).
