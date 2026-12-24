# Feature Specification: Cho máy xử lý tải tệp từ máy điều phối qua LDTP

**Feature Branch**: `024-ldtp-download`

**Issue**: [#24](https://github.com/tinhonline262/c19-dubbing/issues/24)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #24. Máy xử lý không được chạm thẳng vào kho tệp, nên nó xin video và âm thanh từ máy điều phối qua LDTP. Issue này làm chiều tải về, gồm phần xác thực khi mở kết nối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho máy xử lý tải tệp từ máy điều phối qua LDTP (Priority: P1)

Là máy xử lý, tôi nhận được đúng video cần làm mà không cần khóa của kho tệp.

**Why this priority**: Đây là kênh truyền tệp lớn của đề tài.

**Independent Test**: Mở máy chủ ở cổng ngẫu nhiên, tải một tệp 50 MB và so SHA-256.

**Acceptance Scenarios**:

1. **Given** token đúng, tệp có thật, **When** tải về, **Then** tệp trên đĩa trùng SHA-256 với bản gốc.
2. **Given** token sai, **When** gửi `HELLO`, **Then** nhận `UNAUTHORIZED` và kết nối bị đóng.
3. **Given** nối vào rồi im lặng, **When** quá 5 giây, **Then** kết nối bị đóng.

### Edge Cases

- Tệp rỗng.
- Bên nhận đọc chậm: máy chủ không được dồn cả tệp vào bộ nhớ.
- Tệp không tồn tại: `NOT_FOUND`.
- Kết nối đứt giữa chừng: xóa tệp dở.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Máy chủ MUST từ chối kết nối không có token hợp lệ.
- **FR-002**: Bên nhận MUST kiểm SHA-256 trước khi dùng tệp.
- **FR-003**: Mọi thời hạn và kích thước MUST đọc từ cấu hình.
- **FR-004**: Token MUST NOT xuất hiện trong log.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tải tệp 300 MB khi máy chủ chỉ có 256 MB bộ nhớ Java.
- **SC-002**: Mọi kết nối quá hạn được đóng trong tối đa 1 giây sau thời hạn.

## Assumptions

- Ngoài phạm vi: không làm nối lại sau khi đứt: việc đó thuộc #26.
- Ngoài phạm vi: không làm chiều gửi lên.
- Ngoài phạm vi: không bật TLS: Phase 1 hai máy nằm trong cùng mạng Docker nội bộ.
- Cần xong trước: #23 (Tách và ghép khung của giao thức truyền tệp LDTP).
- Cần xong trước: #34 (Lưu và đọc tệp qua một kho chung trên đĩa).
