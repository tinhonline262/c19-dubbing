# Feature Specification: Trang tài liệu API có ví dụ chạy được

**Feature Branch**: `156-api-docs-page`

**Issue**: [#156](https://github.com/tinhonline262/c19-dubbing/issues/156)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #156. Có khóa API rồi nhưng người ngoài không biết gọi gì. Hợp đồng trong `specs/` viết cho nhóm, không phải cho người dùng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trang tài liệu API có ví dụ chạy được (Priority: P1)

Là lập trình viên của trường, tôi nối được C19 vào hệ thống bài giảng trong một buổi chiều.

**Why this priority**: Khóa API không có tài liệu thì gần như không ai dùng.

**Independent Test**: Ca thử trích từng ví dụ trong trang và chạy.

**Acceptance Scenarios**:

1. **Given** người mới có khóa, **When** làm theo trang, **Then** tải được video và lấy được kết quả.
2. **Given** API đổi mà quên sửa trang, **When** CI chạy, **Then** ca thử ví dụ thất bại.

### Edge Cases

- Ví dụ chứa khóa thật do người dùng dán: trang luôn dùng biến môi trường.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi ví dụ MUST chạy được với bản đang phát hành.
- **FR-002**: Trang MUST nêu đủ mã lỗi mà người ngoài có thể gặp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Một người ngoài nhóm làm trọn một vòng trong 30 phút chỉ với trang này.

## Assumptions

- Ngoài phạm vi: không liệt kê API quản trị hay API nội bộ.
- Ngoài phạm vi: không viết thư viện cho từng ngôn ngữ lập trình.
- Cần xong trước: #152 (Cấp và thu hồi khóa API).
- Cần xong trước: #96 (Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR).
