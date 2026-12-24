# Feature Specification: Lồng tiếng Việt cho video tiếng Anh

**Feature Branch**: `188-english-to-vietnamese`

**Issue**: [#188](https://github.com/tinhonline262/c19-dubbing/issues/188)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #188. Sinh viên Việt Nam cần nghe bài giảng tiếng Anh bằng tiếng Việt, và nhóm người này đông hơn nhiều. Chuỗi xử lý giống hệt, chỉ đổi mô hình nghe và giọng đọc.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lồng tiếng Việt cho video tiếng Anh (Priority: P1)

Là sinh viên, tôi nghe bài giảng mở của trường nước ngoài bằng tiếng Việt.

**Why this priority**: Mở ra nhóm người dùng lớn nhất ở Việt Nam.

**Independent Test**: Ba video tiếng Anh có giấy phép mở.

**Acceptance Scenarios**:

1. **Given** video tiếng Anh, chọn chiều Anh sang Việt, **When** chạy, **Then** có video tiếng Việt và phụ đề.
2. **Given** chọn nhầm chiều, **When** chạy khâu chép lời, **Then** job vào `FAILED` với mã `WRONG_LANGUAGE`, hoàn credit.
3. **Given** câu có số và đơn vị, **When** nghe, **Then** đọc đúng tiếng Việt.

### Edge Cases

- Tiếng Việt thường ngắn hơn tiếng Anh: chỗ trống thừa, không được đọc chậm quá mức.
- Tên riêng tiếng Anh trong câu tiếng Việt.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Chiều dịch mới MUST dùng lại nguyên chuỗi xử lý.
- **FR-002**: Mô hình MUST có giấy phép cho dùng thương mại.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ba video mẫu: p95 độ lệch không quá 800 ms.

## Assumptions

- Ngoài phạm vi: không dùng cho video người dùng không có quyền: điều khoản vẫn áp như cũ.
- Ngoài phạm vi: không nhân bản giọng.
- Cần xong trước: #184 (Cho chọn ngôn ngữ đích khi tải video).
- Cần xong trước: #106 (Thay mô hình chép lời bằng bản được phép dùng thương mại).
