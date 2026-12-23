# Feature Specification: Giới hạn dung lượng, số job và tự xóa sau 7 ngày

**Feature Branch**: `069-limits-retention`

**Issue**: [#69](https://github.com/tinhonline262/c19-dubbing/issues/69)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #69. Server có ít đĩa và bộ nhớ. Không có giới hạn thì một người có thể làm đầy đĩa hoặc chiếm hết máy xử lý. Video cũng không nên giữ mãi.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Giới hạn dung lượng, số job và tự xóa sau 7 ngày (Priority: P1)

Là người dùng, tôi biết ngay khi vượt giới hạn và video cũ được dọn tự động.

**Why this priority**: Bảo vệ server khi mở cho nhiều người.

**Independent Test**: Đặt giới hạn nhỏ trong ca thử và dùng đồng hồ giả cho việc xóa.

**Acceptance Scenarios**:

1. **Given** người dùng có 1 job đang chạy, **When** tải thêm video, **Then** job mới nằm chờ.
2. **Given** người dùng đã có 5 job chờ, **When** tải thêm, **Then** nhận 429 `TOO_MANY_JOBS`.
3. **Given** job đã 7 ngày 1 giờ, **When** tới giờ dọn, **Then** job và tệp bị xóa.
4. **Given** gọi API ghi quá mức cấu hình trong một phút, **When** gọi tiếp, **Then** nhận 429 `RATE_LIMITED`, API đọc vẫn dùng được.
5. **Given** đĩa còn 4 GB, mức cấu hình 5 GB, **When** tạo tải lên, **Then** nhận 503 `STORAGE_LOW`.

### Edge Cases

- Video dài 16 phút chỉ biết sau khi tách: job vào `FAILED` với mã `TOO_LONG`.
- Đang tải kết quả lúc bị xóa.
- Tải video lên từng phần gửi nhiều yêu cầu: không được tính vào giới hạn này.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi giới hạn MUST đọc từ cấu hình.
- **FR-002**: Mỗi giới hạn MUST có mã lỗi riêng để giao diện hiện đúng câu.
- **FR-003**: Dữ liệu quá hạn MUST được xóa hết trong 2 giờ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mỗi giới hạn có ít nhất một ca thử.
- **SC-002**: Không còn tệp nào của job đã quá hạn sau lần dọn.

## Assumptions

- Ngoài phạm vi: không làm gói trả phí hay hạn mức theo tháng: việc đó thuộc #89.
- Ngoài phạm vi: không viết cứng con số trong mã.
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
