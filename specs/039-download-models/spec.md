# Feature Specification: Tải đủ mô hình AI bằng một lệnh

**Feature Branch**: `039-download-models`

**Issue**: [#39](https://github.com/tinhonline262/c19-dubbing/issues/39)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #39. Máy xử lý dùng ba mô hình chạy trên CPU: phát hiện tiếng nói, chép lời tiếng Việt và đọc tiếng Anh. Mô hình nặng khoảng 100 MB nên không nằm trong repo; người mới cần cách tải đúng phiên bản.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tải đủ mô hình AI bằng một lệnh (Priority: P1)

Là người viết mã, tôi chạy một lệnh và có đúng mô hình mà server dùng.

**Why this priority**: Khác phiên bản mô hình thì kết quả đo không so được với nhau.

**Independent Test**: Chạy script vào thư mục trống, xóa một tệp rồi chạy lại.

**Acceptance Scenarios**:

1. **Given** thư mục `models/` trống, **When** chạy script, **Then** có đủ bốn mô hình đã giải nén.
2. **Given** đã tải đủ, **When** chạy lại, **Then** xong ngay, không tải lại.
3. **Given** một tệp tải về sai nội dung, **When** script kiểm mã, **Then** báo lỗi, xóa tệp sai và thoát khác 0.

### Edge Cases

- Đứt mạng giữa chừng: lần sau chạy tiếp được, không giữ tệp dở.
- Hết chỗ trống trên đĩa: báo lỗi rõ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Script MUST kiểm mã băm trước khi dùng tệp.
- **FR-002**: Script MUST chạy lại được nhiều lần.
- **FR-003**: Tài liệu MUST ghi giấy phép từng mô hình, trong đó mô hình chép lời chỉ cho dùng phi thương mại.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chạy lần hai xong trong 2 giây.
- **SC-002**: `docs/models.md` có đủ bốn mô hình kèm đường dẫn tới giấy phép.

## Assumptions

- Ngoài phạm vi: không commit mô hình.
- Ngoài phạm vi: không tải Kokoro: Phase 1 chưa dùng.
