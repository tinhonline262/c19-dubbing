# Feature Specification: Cho máy xử lý gửi kết quả về máy điều phối qua LDTP

**Feature Branch**: `025-ldtp-upload`

**Issue**: [#25](https://github.com/tinhonline262/c19-dubbing/issues/25)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #25. Sau khi tách tiếng, đọc câu hoặc ghép video, máy xử lý phải gửi tệp kết quả về máy điều phối. Issue này thêm chiều gửi lên, và chỉ nhận tệp khi hai đầu có cùng SHA-256.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho máy xử lý gửi kết quả về máy điều phối qua LDTP (Priority: P1)

Là máy điều phối, tôi chỉ nhận kết quả nguyên vẹn từ máy xử lý.

**Why this priority**: Thiếu chiều này thì kết quả không về được tới người dùng.

**Independent Test**: Gửi tệp 50 MB, so SHA-256; gửi tệp có mã băm sai.

**Acceptance Scenarios**:

1. **Given** tệp 50 MB, mã băm đúng, **When** gửi, **Then** nhận `UPLOAD_OK` và tệp trong kho trùng SHA-256.
2. **Given** mã băm khai sai, **When** gửi xong, **Then** nhận `HASH_MISMATCH`, kho không có tệp đó.
3. **Given** máy chủ ghi đĩa chậm, **When** gửi, **Then** bên gửi dừng ở 2 MiB chưa xác nhận.

### Edge Cases

- Gửi nhiều byte hơn kích thước đã khai.
- Kết nối đứt giữa chừng: tệp tạm được dọn.
- Tên tệp có `../`: tên lưu do máy chủ tự đặt.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Máy chủ MUST chỉ lưu tệp khi SHA-256 khớp.
- **FR-002**: Máy chủ MUST chỉ xác nhận byte đã ghi xuống đĩa.
- **FR-003**: Tên lưu trữ MUST do máy chủ đặt.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Gửi 10 tệp 50 MB cùng lúc không lỗi, đủ 10 tệp đúng mã băm.
- **SC-002**: Sau khi đứt kết nối, thư mục tạm trống trong vòng 1 phút.

## Assumptions

- Ngoài phạm vi: không làm nối lại sau khi đứt: việc đó thuộc #26, nhưng `UPLOAD_READY` vẫn trả `offset` bằng 0 đúng như hợp đồng.
- Ngoài phạm vi: không thêm thông điệp ngoài bảng trong `docs/design.md`.
- Cần xong trước: #24 (Cho máy xử lý tải tệp từ máy điều phối qua LDTP).
