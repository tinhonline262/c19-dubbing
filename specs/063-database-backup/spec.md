# Feature Specification: Sao lưu database mỗi ngày và khôi phục được

**Feature Branch**: `063-database-backup`

**Issue**: [#63](https://github.com/tinhonline262/c19-dubbing/issues/63)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #63. Database nằm trong một tệp trên một ổ đĩa. Hỏng tệp đó là mất danh sách video của mọi người. H2 có lệnh sao lưu khi đang chạy, nên không cần dừng hệ thống.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sao lưu database mỗi ngày và khôi phục được (Priority: P1)

Là owner, tôi khôi phục được danh sách job khi ổ đĩa hỏng.

**Why this priority**: Chưa có bản sao lưu thì chưa nên cho người ngoài dùng.

**Independent Test**: Sao lưu, xóa database, khôi phục rồi so dữ liệu.

**Acceptance Scenarios**:

1. **Given** có 10 job, **When** sao lưu, xóa tệp database, khôi phục, **Then** đủ 10 job.
2. **Given** đã có 7 bản, **When** sao lưu thêm, **Then** bản cũ nhất bị xóa.
3. **Given** đang có người dùng, **When** sao lưu, **Then** API vẫn trả lời bình thường.

### Edge Cases

- Thư mục đích không ghi được: báo lỗi trong log, ứng dụng vẫn chạy.
- Hai lần sao lưu chồng nhau.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST sao lưu ít nhất mỗi ngày một lần mà không dừng dịch vụ.
- **FR-002**: Bản sao lưu MUST khôi phục được trên máy khác.
- **FR-003**: Người vận hành MUST biết được lần sao lưu gần nhất thành công lúc nào.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Khôi phục theo tài liệu xong trong 10 phút trên máy sạch.
- **SC-002**: Mất tối đa 24 giờ dữ liệu.

## Assumptions

- Ngoài phạm vi: không sao lưu video.
- Ngoài phạm vi: không chép bản sao lưu sang máy khác: owner làm.
- Cần xong trước: #54 (Lưu job vào database để khởi động lại không mất).
