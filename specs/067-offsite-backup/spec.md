# Feature Specification: Đưa bản sao lưu ra máy khác và diễn tập khôi phục

**Feature Branch**: `067-offsite-backup`

**Issue**: [#67](https://github.com/tinhonline262/c19-dubbing/issues/67)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #67. Bản sao lưu nằm cùng ổ đĩa với dữ liệu gốc thì hỏng cùng nhau. Cần chép sang một máy khác mỗi ngày và thử khôi phục thật một lần trước khi mời người dùng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đưa bản sao lưu ra máy khác và diễn tập khôi phục (Priority: P1)

Là owner, tôi mất cả server mà vẫn dựng lại được danh sách job.

**Why this priority**: Bản sao lưu chưa thử khôi phục thì chưa tính là có.

**Independent Test**: Diễn tập khôi phục trên máy khác.

**Acceptance Scenarios**:

1. **Given** server hỏng, **When** khôi phục từ máy kia, **Then** có đủ job tới lần sao lưu gần nhất.
2. **Given** việc chép bị lỗi hai ngày, **When** quá 26 giờ, **Then** owner nhận được cảnh báo.

### Edge Cases

- Máy nhận tắt.
- Ổ đĩa máy nhận đầy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản sao lưu MUST có ở ít nhất hai máy.
- **FR-002**: Việc chép thất bại MUST được cảnh báo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Khôi phục trên máy sạch trong 30 phút.
- **SC-002**: Mất tối đa 24 giờ dữ liệu.

## Assumptions

- Ngoài phạm vi: không ghi tên máy hay địa chỉ vào issue.
- Ngoài phạm vi: không sao lưu video.
- Cần xong trước: #63 (Sao lưu database mỗi ngày và khôi phục được).
- Cần xong trước: #21 (Bật tự động đưa bản mới lên staging).
