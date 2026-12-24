# Feature Specification: Tải lại đúng video cũ thì có kết quả ngay

**Feature Branch**: `150-result-reuse`

**Issue**: [#150](https://github.com/tinhonline262/c19-dubbing/issues/150)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #150. Người dùng hay tải lại cùng một tệp vì quên là đã làm rồi. Hệ thống hiện chạy lại từ đầu và trừ credit lần nữa cho đúng kết quả cũ. Trang giới thiệu cũng đang hứa tính năng này.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tải lại đúng video cũ thì có kết quả ngay (Priority: P1)

Là giảng viên, tôi lỡ tải lại tệp cũ và có ngay kết quả, không mất credit.

**Why this priority**: Tiết kiệm máy, tiền dịch và credit của người dùng.

**Independent Test**: Tải cùng một tệp hai lần, rồi đổi giọng và tải lần ba.

**Acceptance Scenarios**:

1. **Given** video đã làm xong hôm qua, **When** tải lại đúng tệp đó, cùng giọng, **Then** mở ngay kết quả cũ, không trừ credit.
2. **Given** cùng tệp nhưng khác giọng, khác mức tiếng gốc, hoặc vừa sửa bảng thuật ngữ, **When** tải lên, **Then** chạy job mới.
3. **Given** hai tài khoản tải cùng một tệp, **When** tải lên, **Then** mỗi người có job riêng, không ai biết về người kia.
4. **Given** video cũ đã sửa ba câu, **When** tải lại, **Then** thấy đúng bản đã sửa.

### Edge Cases

- Job cũ hết hạn lưu trong lúc đang tải lên: chạy job mới.
- Tên tệp khác nhưng nội dung giống: vẫn là trùng.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Việc dùng lại MUST chỉ xảy ra trong cùng một tài khoản.
- **FR-002**: Dùng lại MUST NOT trừ credit.
- **FR-003**: Người dùng MUST có cách làm lại từ đầu.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc tải xong tới lúc mở được kết quả cũ dưới 3 giây.

## Assumptions

- Ngoài phạm vi: không so giữa hai tài khoản: làm vậy là để lộ việc người khác đã tải tệp đó.
- Ngoài phạm vi: không giữ kết quả lâu hơn thời hạn lưu của job.
- Cần xong trước: #120 (Cho người dùng chọn giọng đọc khi tải video lên).
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
- Cần xong trước: #146 (Giữ tiếng gốc nhỏ bên dưới giọng tiếng Anh).
- Cần xong trước: #144 (Cho mỗi người một bảng thuật ngữ riêng khi dịch).
