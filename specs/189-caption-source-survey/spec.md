# Feature Specification: Khảo sát điều khoản và nguồn phụ đề của các trang học trực tuyến

**Feature Branch**: `189-caption-source-survey`

**Issue**: [#189](https://github.com/tinhonline262/c19-dubbing/issues/189)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #189. Bước sau của tiện ích là lồng tiếng từ phụ đề có sẵn trên Udemy, Coursera và các trang tương tự. Chưa biết trang nào cho phép và lấy phụ đề bằng cách nào, nên phải khảo sát trước khi hứa hay viết mã.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Khảo sát điều khoản và nguồn phụ đề của các trang học trực tuyến (Priority: P1)

Là owner, tôi biết nên làm trang nào trước và trang nào không nên động tới.

**Why this priority**: Viết mã rồi mới phát hiện vi phạm điều khoản là mất công vô ích.

**Independent Test**: Mỗi kết luận có liên kết tới đúng mục điều khoản.

**Acceptance Scenarios**:

1. **Given** bốn trang đã khảo sát, **When** đọc bảng, **Then** mỗi trang có kết luận và lý do.
2. **Given** owner chọn một trang, **When** mở issue mới, **Then** có đủ thông tin để viết spec.

### Edge Cases

- Điều khoản mơ hồ: xếp vào phải xin phép.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi kết luận MUST có nguồn và ngày đọc.
- **FR-002**: Trang cấm truy cập tự động MUST xếp vào không làm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Bốn trang có kết luận rõ ràng.

## Assumptions

- Ngoài phạm vi: không viết mã cho trang nào.
- Ngoài phạm vi: không thử vượt qua lớp bảo vệ nội dung.
- Cần xong trước: #177 (Tiện ích xử lý đúng bài đang làm, chưa có bản Anh và máy chủ mất kết nối).
