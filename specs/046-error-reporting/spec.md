# Feature Specification: Báo lỗi thật về Sentry khi phát triển

**Feature Branch**: `046-error-reporting`

**Issue**: [#46](https://github.com/tinhonline262/c19-dubbing/issues/46)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #46. Khi nhiều người cùng thử, lỗi nằm rải rác trong log từng máy. Sentry là dịch vụ gom lỗi về một chỗ. Chỉ dùng phần bắt lỗi, mặc định tắt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Báo lỗi thật về Sentry khi phát triển (Priority: P1)

Là người viết mã, tôi thấy lỗi của cả nhóm ở một chỗ, kèm mã job.

**Why this priority**: Rút ngắn thời gian tìm lỗi khi nhiều người cùng thử.

**Independent Test**: Trỏ DSN vào máy chủ HTTP giả trong ca thử.

**Acceptance Scenarios**:

1. **Given** không đặt biến nào, **When** khởi động và gây lỗi, **Then** không có kết nối nào ra ngoài.
2. **Given** `C19_TELEMETRY=sentry` nhưng thiếu DSN, **When** khởi động, **Then** chạy bình thường với bản Noop.
3. **Given** đã bật, máy chủ Sentry treo, **When** gây lỗi, **Then** nơi gọi không bị chậm quá 10 ms.

### Edge Cases

- Giá trị lạ của `C19_TELEMETRY`: coi như tắt.
- Thông báo lỗi có chứa khóa hoặc lời giảng.
- Sentry trả lỗi hoặc không tới được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mặc định MUST tắt.
- **FR-002**: Việc gửi MUST bất đồng bộ với thời hạn 1 giây.
- **FR-003**: Nội dung gửi đi MUST NOT chứa khóa, lời giảng, prompt hay email.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Gây 1.000 lỗi liên tiếp khi Sentry treo: thời gian xử lý không tăng quá 5%.
- **SC-002**: Ca thử xác nhận nội dung gửi đi không có khóa và lời giảng.

## Assumptions

- Ngoài phạm vi: không sửa `core/pom.xml` và các tệp Compose.
- Ngoài phạm vi: không dùng replay, profiling, cron monitor, release health hay theo dõi hiệu năng.
- Ngoài phạm vi: không gọi trong vòng lặp từng đoạn hay mỗi khối `DATA`.
- Ngoài phạm vi: không chặn luồng của Netty.
