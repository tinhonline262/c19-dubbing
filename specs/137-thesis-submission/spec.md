# Feature Specification: Tập bảo vệ và nộp bài

**Feature Branch**: `137-thesis-submission`

**Issue**: [#137](https://github.com/tinhonline262/c19-dubbing/issues/137)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #137. Hạn nộp là 19/2, ngay sau Tết. Kế hoạch nộp ngày 18/2 để còn một ngày dự phòng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tập bảo vệ và nộp bài (Priority: P1)

Là trưởng nhóm, tôi nộp đủ bài trước hạn một ngày.

**Why this priority**: Nộp muộn thì mọi phần trước đó không được tính.

**Independent Test**: Người khác mở từng tệp từ liên kết đã nộp.

**Acceptance Scenarios**:

1. **Given** ngày 18/2, **When** nộp bài, **Then** có xác nhận đã nhận đủ tệp.
2. **Given** một thành viên vắng, **When** tập lượt hai, **Then** người khác nói thay được phần đó.

### Edge Cases

- Hệ thống nộp bài của trường quá tải: nộp từ sáng, có bản gửi qua email.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản đã nộp MUST có thẻ trong repo.
- **FR-002**: Mọi tệp MUST mở được từ máy không đăng nhập.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Nộp xong trước 18:00 ngày 18/2.

## Assumptions

- Ngoài phạm vi: không merge gì vào `main` trong ngày nộp.
- Cần xong trước: #134 (Làm slide bảo vệ).
- Cần xong trước: #135 (Quay video demo dự phòng và viết kịch bản demo).
- Cần xong trước: #136 (Đóng gói bài nộp chạy được trên máy khác).
- Cần xong trước: #133 (Viết báo cáo phần số liệu, nhật ký AI và hạn chế (mục 7 đến 10)).
- Không bắt đầu trước ngày 17/02/2027.
