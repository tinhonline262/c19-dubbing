# Feature Specification: Đo độ chính xác chép lời và tốc độ xử lý trên giọng người thật

**Feature Branch**: `022-asr-benchmark`

**Issue**: [#22](https://github.com/tinhonline262/c19-dubbing/issues/22)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #22. Cả sản phẩm dựa vào việc chép lời đủ đúng và máy đủ nhanh, nhưng mới thử với giọng máy. Issue này đo trên giọng người thật để biết có phải đổi mô hình hay không, trước khi làm tiếp. Theo [bài đo của VietNote ASR](https://github.com/kaisye/vietnote-asr), mô hình đang chọn chỉ nhận đúng khoảng 29% từ tiếng Anh nằm trong câu tiếng Việt, mà bài giảng kỹ thuật thì đầy những từ như vậy. Bản dự kiến thay vào lúc mở bán, được phép dùng thương mại, còn thấp hơn: khoảng 14%.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo độ chính xác chép lời và tốc độ xử lý trên giọng người thật (Priority: P1)

Là owner, tôi có số thật để quyết định giữ hay đổi mô hình chép lời.

**Why this priority**: Chép lời sai nhiều thì mọi phần sau đều vô ích.

**Independent Test**: Chạy lại công cụ trên cùng tệp và ra cùng WER.

**Acceptance Scenarios**:

1. **Given** có âm thanh và bản chép tay, **When** chạy công cụ đo, **Then** có một dòng CSV đủ cột.
2. **Given** chạy lại cùng tệp, cùng commit, **When** so hai lần, **Then** WER giống hệt nhau.
3. **Given** bản chuẩn đã đánh dấu thuật ngữ tiếng Anh, **When** chạy công cụ đo, **Then** có số thuật ngữ nhận đúng, tách khỏi WER chung.

### Edge Cases

- Bản chuẩn có dấu câu và chữ hoa, bản máy thì không: chuẩn hóa trước khi so.
- Số viết bằng chữ và bằng chữ số.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng số liệu MUST có mã commit và cấu hình máy.
- **FR-002**: Báo cáo MUST kết luận: đủ dùng, cần sửa, hay phải đổi mô hình.
- **FR-003**: Báo cáo MUST có tỷ lệ nhận đúng thuật ngữ tiếng Anh.
- **FR-004**: Âm thanh của người thật MUST NOT vào repo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Có số đo của cả hai mô hình trên ít nhất 5 phút giọng người thật.
- **SC-002**: WER trên 25% thì báo owner ngay trong issue, trước khi làm tiếp.

## Assumptions

- Ngoài phạm vi: không commit âm thanh hay lời đã chép của người thật, chỉ commit số liệu.
- Ngoài phạm vi: không đổi mô hình: chỉ đề xuất.
- Cần xong trước: #44 (Tạo video bài giảng mẫu bằng giọng tổng hợp).
- Cần xong trước: #56 (Chép lời một tệp âm thanh tiếng Việt thành các câu có mốc thời gian).
- Cần xong trước: #57 (Đọc một câu tiếng Anh thành âm thanh).
- Cần xong trước: #53 (Dịch các câu bằng Gemini và từ chối phản hồi sai).
