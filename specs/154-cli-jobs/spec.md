# Feature Specification: Xem tiến độ và tải kết quả bằng dòng lệnh

**Feature Branch**: `154-cli-jobs`

**Issue**: [#154](https://github.com/tinhonline262/c19-dubbing/issues/154)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #154. Tải lên xong mà phải mở trình duyệt để lấy kết quả thì công cụ dòng lệnh mới đi được nửa đường. Ba lệnh nữa là đủ một vòng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xem tiến độ và tải kết quả bằng dòng lệnh (Priority: P1)

Là người viết script, tôi gửi video buổi tối và sáng ra có sẵn kết quả trong thư mục.

**Why this priority**: Trọn một vòng thì mới tự động hóa được.

**Independent Test**: Máy chủ giả gửi SSE rồi cắt kết nối giữa chừng.

**Acceptance Scenarios**:

1. **Given** job đang chạy, **When** `c19 watch`, **Then** thấy tiến độ đổi trong 1 giây, xong thì thoát với mã 0.
2. **Given** job hỏng, **When** `c19 watch`, **Then** in lý do bằng tiếng Việt, thoát với mã 1.
3. **Given** đứt mạng khi tải kết quả, **When** chạy lại lệnh, **Then** tải tiếp phần còn thiếu.

### Edge Cases

- Mã job viết tắt trùng hai job: liệt kê để chọn.
- Thư mục đích đã có tệp cùng tên: hỏi, hoặc dùng `--force`.
- Job ở `DEGRADED`: `watch` in lý do rồi thoát với mã 5, không chờ mãi; `download` tải video gốc và phụ đề Việt, nói rõ chưa có bản Anh.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mất kết nối SSE MUST tự nối lại, không báo job hỏng.
- **FR-002**: Tệp tải dở MUST NOT nằm ở đúng tên cuối cho tới khi tải xong.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Một lệnh đi trọn vòng với video mẫu 5 phút.

## Assumptions

- Ngoài phạm vi: không sửa lời hay chia sẻ từ dòng lệnh.
- Ngoài phạm vi: không xóa video từ dòng lệnh.
- Cần xong trước: #27 (Tải video lên bằng một lệnh, đứt mạng tự gửi tiếp).
