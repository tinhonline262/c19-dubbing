# Feature Specification: Cài công cụ dòng lệnh bằng một tệp, không cần có sẵn Java

**Feature Branch**: `158-cli-release`

**Issue**: [#158](https://github.com/tinhonline262/c19-dubbing/issues/158)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #158. Bắt giảng viên cài JDK 21 rồi gõ `java -jar` thì không ai dùng. Java cho phép đóng kèm một bản chạy rút gọn, nên người dùng chỉ tải một tệp nén và chạy.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cài công cụ dòng lệnh bằng một tệp, không cần có sẵn Java (Priority: P1)

Là giảng viên, tôi tải một tệp, giải nén và dùng được ngay.

**Why this priority**: Công cụ không cài được thì ba issue trước không tới tay ai.

**Independent Test**: Chạy trên máy ảo mới của cả ba hệ điều hành trong CI.

**Acceptance Scenarios**:

1. **Given** máy không có Java, **When** giải nén và chạy `c19 --version`, **Then** in đúng phiên bản.
2. **Given** tệp bị sửa, **When** kiểm mã băm theo README, **Then** không khớp.
3. **Given** gắn thẻ mới, **When** workflow chạy, **Then** có bản phát hành đủ ba hệ điều hành.

### Edge Cases

- macOS chặn tệp chưa ký: có hướng dẫn mở, ghi rõ vì sao.
- Thiếu một module Java: lệnh kiểm thử trong CI phải bắt được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bản phát hành MUST build từ đúng thẻ trong CI, không từ máy cá nhân.
- **FR-002**: Mỗi tệp MUST có mã SHA-256.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mỗi gói nén dưới 60 MB.
- **SC-002**: Cài xong và chạy lệnh đầu tiên trong 2 phút.

## Assumptions

- Ngoài phạm vi: không đưa lên Homebrew, winget hay Maven Central ở issue này.
- Ngoài phạm vi: không tự cập nhật.
- Ngoài phạm vi: không hướng dẫn chạy thẳng script tải từ mạng.
- Cần xong trước: #155 (Hiện đúng ở màn hình hẹp, trong pipe và trong script).
