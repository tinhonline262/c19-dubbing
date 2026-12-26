# Feature Specification: Viết ngắn lại câu dịch quá dài để lời khớp hình hơn

**Feature Branch**: `118-shorten-long-lines`

**Issue**: [#118](https://github.com/tinhonline262/c19-dubbing/issues/118)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #118. Câu tiếng Anh dài hơn chỗ trống thì phải đọc nhanh, tối đa 1,25 lần; vẫn dài thì đẩy lùi câu sau và lời lệch khỏi hình. Cách giảm lệch tốt nhất là xin LLM viết lại câu đó ngắn hơn, đúng một lần.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Viết ngắn lại câu dịch quá dài để lời khớp hình hơn (Priority: P1)

Là người xem, tôi nghe câu tiếng Anh đúng lúc hình đang nói tới.

**Why this priority**: Độ lệch là số liệu trọng tâm của đề tài; đây là bước giảm lệch nhiều nhất.

**Independent Test**: LLM giả trả về câu ngắn, câu dài hơn, câu sai mã.

**Acceptance Scenarios**:

1. **Given** câu đọc mất 6,1 giây trong chỗ trống 4,0 giây, **When** viết ngắn rồi đọc lại, **Then** câu vừa chỗ trống, hoặc lệch ít hơn trước.
2. **Given** bài không có câu nào tràn, **When** chạy, **Then** không gọi LLM thêm lần nào.
3. **Given** LLM trả câu dài hơn hoặc sai mã, **When** kiểm, **Then** giữ câu cũ, job vẫn xong.
4. **Given** đã chạm trần chi phí tháng, **When** tới bước này, **Then** bỏ qua, job vẫn xong.

### Edge Cases

- Câu ngắn làm mất con số hoặc chữ viết tắt của câu cũ: giữ câu cũ.
- Nhóm trước chưa xong nên chưa biết câu đầu có bị đẩy lùi không: xét theo chỗ trống của riêng câu đó.
- Lời giảng chứa câu lệnh: vẫn chỉ là dữ liệu, chạy lại bốn ca PI-1 đến PI-4 ở bước này.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi câu MUST được viết ngắn nhiều nhất một lần.
- **FR-002**: Bước này hỏng MUST NOT làm hỏng job.
- **FR-003**: Câu không đổi MUST NOT bị đọc lại.
- **FR-004**: Số và chữ viết tắt trong câu cũ MUST còn trong câu ngắn, nếu không thì giữ câu cũ.
- **FR-005**: Phụ đề tiếng Anh MUST là đúng câu đã đọc.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trên bài mẫu 5 phút, p95 độ lệch giảm so với khi tắt bước này; ghi cả hai số trong PR.
- **SC-002**: Số token thêm không quá 30% so với bước dịch.
- **SC-003**: Video 5 phút, giọng Piper: bước này làm job lâu thêm không quá 5 giây.

## Assumptions

- Ngoài phạm vi: không cắt âm thanh, không bỏ câu.
- Ngoài phạm vi: không viết lại câu không tràn.
- Ngoài phạm vi: không thêm trạng thái job mới.
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
- Cần xong trước: #91 (Dừng dịch khi chạm trần chi phí LLM của tháng).
