# Feature Specification: Khai các kiểu dữ liệu dùng chung về video, đoạn và câu

**Feature Branch**: `031-core-model`

**Issue**: [#31](https://github.com/tinhonline262/c19-dubbing/issues/31)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #31. Nhiều phần cùng làm việc với "job" (một lần lồng tiếng một video), "đoạn" (khoảng 30 giây tiếng) và "câu". Khai chúng một lần trong `core` để các phần khác không tự đặt kiểu riêng rồi lệch nhau.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Khai các kiểu dữ liệu dùng chung về video, đoạn và câu (Priority: P1)

Là người viết mã, tôi dùng cùng một kiểu dữ liệu ở máy điều phối và máy xử lý.

**Why this priority**: Nhiều issue khác chờ các kiểu này.

**Independent Test**: Ca thử thuần Java cho các bước chuyển trạng thái.

**Acceptance Scenarios**:

1. **Given** job đang ở `TRANSCRIBING`, **When** chuyển sang `TRANSLATING`, **Then** hợp lệ.
2. **Given** job đã `DONE`, **When** chuyển sang trạng thái khác, **Then** bị từ chối.
3. **Given** in một `Utterance` ra log, **When** đọc log, **Then** không thấy lời giảng.

### Edge Cases

- Mốc âm.
- Tiêu đề rỗng hoặc dài hơn 200 ký tự.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST từ chối bước chuyển trạng thái không có trong hợp đồng.
- **FR-002**: Lời giảng MUST NOT xuất hiện khi in đối tượng.

### Key Entities

- **Job**: một lần lồng tiếng một video cho một người dùng.
- **Đoạn**: khoảng 30 giây tiếng, đơn vị giao việc chép lời.
- **Nhóm đọc**: vài câu liền nhau, đơn vị giao việc đọc.
- **Câu**: mốc bắt đầu, mốc kết thúc, lời Việt, lời Anh.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi bước chuyển trong hợp đồng có ca thử, kể cả các bước bị cấm.

## Assumptions

- Ngoài phạm vi: không thêm thư viện nào vào `core/pom.xml`.
- Ngoài phạm vi: không khai port hay lớp xử lý.
