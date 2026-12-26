# Feature Specification: Tải đủ mô hình AI bằng một lệnh

**Feature Branch**: `039-download-models`

**Issue**: [#39](https://github.com/tinhonline262/c19-dubbing/issues/39)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #39. Máy xử lý dùng ba mô hình chạy trên CPU: phát hiện tiếng nói, chép lời tiếng Việt và đọc tiếng Anh. Mô hình nặng khoảng 100 MB nên không nằm trong repo; người mới cần cách tải đúng phiên bản. Giọng đọc còn cần một từ điển phát âm đúng kiểu: `ljspeech` học bằng âm vị Anh-Anh, ghép với từ điển Anh-Mỹ có sẵn thì máy nghe lại sai 13,7% số từ, ghép đúng chỉ sai 0,4%.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tải đủ mô hình AI bằng một lệnh (Priority: P1)

Là người viết mã, tôi chạy một lệnh và có đúng mô hình mà server dùng.

**Why this priority**: Khác phiên bản mô hình thì kết quả đo không so được với nhau.

**Independent Test**: Chạy script vào thư mục trống, xóa một tệp rồi chạy lại.

**Acceptance Scenarios**:

1. **Given** thư mục `models/` trống, **When** chạy script, **Then** có đủ ba mô hình đã giải nén và từ điển.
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
- **FR-004**: Tài liệu MUST ghi giọng nào đi với từ điển nào.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chạy lần hai xong trong 2 giây.
- **SC-002**: `docs/models.md` có đủ ba mô hình và từ điển, kèm đường dẫn tới giấy phép.
- **SC-003**: Sinh lại từ điển trên máy khác ra đúng mã SHA-256 ở trên.

## Assumptions

- Ngoài phạm vi: không commit mô hình.
- Ngoài phạm vi: không tải Kokoro: Phase 1 chưa dùng.
- Ngoài phạm vi: không dùng `lexicon-en-us.txt` cho giọng `ljspeech`.
- Ngoài phạm vi: không đưa `espeak-ng` vào sản phẩm: nó theo GPL-3.0, chỉ chạy một lần trên máy người sinh từ điển.
