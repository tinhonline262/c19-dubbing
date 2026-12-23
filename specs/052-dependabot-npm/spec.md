# Feature Specification: Tự nhận bản vá cho thư viện web và giữ Java ở bản 21

**Feature Branch**: `052-dependabot-npm`

**Issue**: [#52](https://github.com/tinhonline262/c19-dubbing/issues/52)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #52. Dependabot là bot mở PR khi thư viện có bản mới. Nó đang theo dõi Java, Docker và GitHub Actions, chưa theo dõi thư mục `web/`. Nó cũng từng đề xuất lên Java 25, trong khi dự án quy định Java 21.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tự nhận bản vá cho thư viện web và giữ Java ở bản 21 (Priority: P1)

Là người bảo trì, tôi nhận PR vá lỗ hổng cho web mà không bị làm phiền bởi bản Java không dùng.

**Why this priority**: Web đang chạy công khai nên cần vá kịp thời.

**Independent Test**: Đọc tệp cấu hình và build lại hai ảnh.

**Acceptance Scenarios**:

1. **Given** có bản vá mới của một thư viện web, **When** Dependabot chạy hằng tuần, **Then** một PR gộp được mở.
2. **Given** có ảnh Java 25, **When** Dependabot chạy, **Then** không có PR nào được mở.

### Edge Cases

- Tag ảnh Maven chứa cả số Maven lẫn số JDK: chỉ chặn đổi JDK.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST theo dõi bản mới của thư viện trong `web/`.
- **FR-002**: Hệ thống MUST NOT đề xuất Java khác bản 21.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Cấu hình có đủ bốn nhóm: actions, maven, docker, npm.
- **SC-002**: Hai ảnh Docker build bằng JDK 21.

## Assumptions

- Ngoài phạm vi: không nâng thư viện nào trong PR này.
- Ngoài phạm vi: không tự đóng PR #1: owner sẽ đóng.
