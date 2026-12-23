# Feature Specification: Bật tự động đưa bản mới lên staging

**Feature Branch**: `021-enable-staging`

**Issue**: [#21](https://github.com/tinhonline262/c19-dubbing/issues/21)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #21. Workflow deploy đã có nhưng chưa từng chạy: cả 21 lần đều bị bỏ qua. Cần sửa cấu hình server và workflow để mỗi lần merge vào `main` thì staging tự cập nhật. Chi tiết server owner giữ riêng, không ghi ở đây.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bật tự động đưa bản mới lên staging (Priority: P1)

Là thành viên nhóm, tôi merge xong và vài phút sau thử được trên staging.

**Why this priority**: Không có staging thì chỉ thử được trên máy cá nhân.

**Independent Test**: Merge một thay đổi nhỏ và xem staging đổi theo.

**Acceptance Scenarios**:

1. **Given** merge vào `main`, **When** chờ workflow, **Then** staging chạy đúng mã commit đó.
2. **Given** đưa lên một bản cố tình hỏng, **When** workflow chạy, **Then** staging tự về bản trước và workflow báo lỗi.

### Edge Cases

- Server thiếu bộ nhớ khi chạy cả staging và production: staging tắt được khi không dùng.
- Hai lần merge sát nhau.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Staging MUST tự cập nhật sau mỗi lần merge.
- **FR-002**: Bản không khỏe MUST tự được thay bằng bản trước.
- **FR-003**: Khóa bí mật MUST chỉ nằm trên server hoặc trong GitHub Environment.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ merge tới staging chạy bản mới dưới 15 phút.
- **SC-002**: Quay lui thành công trong một lần diễn tập.

## Assumptions

- Ngoài phạm vi: không ghi địa chỉ, cổng, tên khóa hay nội dung khóa vào issue, PR hoặc log.
- Ngoài phạm vi: không tạo tag production.
- Cần xong trước: #40 (Build và khởi động thử ảnh Docker trong mọi PR).
