# Feature Specification: Thay mô hình chép lời bằng bản được phép dùng thương mại

**Feature Branch**: `106-commercial-asr`

**Issue**: [#106](https://github.com/tinhonline262/c19-dubbing/issues/106)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #106. Mô hình chép lời đang dùng (Zipformer 30M) có giấy phép CC BY-NC-ND, cấm dùng cho mục đích thương mại. Chưa thay thì không được thu tiền của ai.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thay mô hình chép lời bằng bản được phép dùng thương mại (Priority: P1)

Là owner, tôi thu tiền mà không vi phạm giấy phép của ai.

**Why this priority**: Đây là điều kiện cứng để mở bán.

**Independent Test**: Chạy cùng một bộ âm thanh qua cả ba ứng viên và mô hình đang dùng.

**Acceptance Scenarios**:

1. **Given** ba ứng viên và mô hình đang dùng, **When** đo trên cùng âm thanh, **Then** có bảng so sánh đủ cột.
2. **Given** đã chọn mô hình mới, **When** đổi `languages.yml` và tải mô hình, **Then** chuỗi job chạy như cũ, không sửa mã Java ngoài động cơ mới nếu cần.

### Edge Cases

- Mô hình mới trả sẵn dấu câu và chữ số: bước dịch vẫn phải nhận đúng.
- Ứng viên chưa có bản ONNX: ghi lại công chuyển đổi, đừng tính là làm được ngay.
- Mô hình mới cần nhiều bộ nhớ hơn mức của container.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi mô hình dùng khi thu tiền MUST có giấy phép cho dùng thương mại, có liên kết trong `docs/models.md`.
- **FR-002**: Đổi mô hình cùng loại động cơ MUST NOT phải sửa mã.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tỷ lệ từ sai không tăng quá 3 điểm phần trăm so với mô hình cũ, hoặc owner chấp nhận bằng chữ trong issue.
- **SC-002**: Video 5 phút vẫn xong trong thời hạn của Phase 2.

## Assumptions

- Ngoài phạm vi: không tự huấn luyện mô hình.
- Ngoài phạm vi: không giữ lại mô hình cũ ở production sau khi đổi.
- Cần xong trước: #22 (Đo độ chính xác chép lời và tốc độ xử lý trên giọng người thật).
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
