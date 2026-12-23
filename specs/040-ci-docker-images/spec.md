# Feature Specification: Build và khởi động thử ảnh Docker trong mọi PR

**Feature Branch**: `040-ci-docker-images`

**Issue**: [#40](https://github.com/tinhonline262/c19-dubbing/issues/40)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #40. Ảnh Docker của máy điều phối và máy xử lý chỉ được build khi deploy. Lỗi trong Dockerfile vì vậy chỉ lộ ra lúc đưa lên server.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Build và khởi động thử ảnh Docker trong mọi PR (Priority: P1)

Là người sửa mã, tôi biết ngay trong PR nếu ảnh Docker hỏng.

**Why this priority**: Lỗi phát hiện ở PR rẻ hơn lỗi phát hiện lúc deploy.

**Independent Test**: Cố tình làm hỏng Dockerfile trên nhánh thử và thấy CI đỏ.

**Acceptance Scenarios**:

1. **Given** PR không đổi gì về Docker, **When** CI chạy, **Then** hai ảnh build được và khởi động được.
2. **Given** PR đổi sai tên tệp jar trong Dockerfile, **When** CI chạy, **Then** job `images` thất bại.

### Edge Cases

- Ứng dụng cần ghi ra ngoài `/tmp`: chạy thử với hệ tệp chỉ đọc sẽ lộ ra.
- Ảnh chạy chậm: chờ tối đa 60 giây rồi in log.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: CI MUST build cả hai ảnh trong mọi PR.
- **FR-002**: CI MUST chạy thử ảnh với hệ tệp chỉ đọc và không có quyền đặc biệt.
- **FR-003**: Khi thất bại, CI MUST in log của container.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Cả hai ảnh build và khởi động được trong một lượt CI.
- **SC-002**: Job xong trong 6 phút khi có cache.

## Assumptions

- Ngoài phạm vi: không đẩy ảnh lên registry.
- Ngoài phạm vi: không sửa `deploy.yml`.
