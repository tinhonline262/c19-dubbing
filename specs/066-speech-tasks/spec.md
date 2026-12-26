# Feature Specification: Chép lời và đọc tiếng Anh thật trong chuỗi job

**Feature Branch**: `066-speech-tasks`

**Issue**: [#66](https://github.com/tinhonline262/c19-dubbing/issues/66)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #66. Đây là mảnh cuối của luồng lõi: thay hai động cơ giả bằng mô hình thật để video ra có giọng tiếng Anh.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chép lời và đọc tiếng Anh thật trong chuỗi job (Priority: P1)

Là giảng viên, tôi tải bài giảng tiếng Việt lên và nghe được bản tiếng Anh.

**Why this priority**: Đây là lúc sản phẩm có giá trị thật lần đầu.

**Independent Test**: Chạy video mẫu 30 giây với mô hình thật và bộ dịch giả hoặc thật.

**Acceptance Scenarios**:

1. **Given** video mẫu 30 giây, có mô hình và khóa dịch, **When** chạy chuỗi job, **Then** video ra có giọng tiếng Anh, phụ đề Việt và Anh đúng nội dung.
2. **Given** máy xử lý chưa tải mô hình, **When** khởi động, **Then** không khai khả năng đó và báo thiếu tệp nào.
3. **Given** `parallel-tasks` là 4, **When** chạy 4 việc cùng lúc, **Then** đủ câu đủ từ như khi chạy lần lượt, chỉ một bản mô hình trong bộ nhớ.

### Edge Cases

- Đoạn không có tiếng nói nào.
- Mốc câu tính theo đoạn phải cộng thêm mốc đầu đoạn.
- Tệp mô hình hỏng: báo lỗi lúc khởi động, không đợi tới việc đầu tiên.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mốc câu MUST tính theo cả video, không theo đoạn.
- **FR-002**: Máy xử lý MUST chỉ nhận việc mà nó có mô hình.
- **FR-003**: Mô hình MUST được nạp đúng một lần trong đời tiến trình: nạp bộ chép lời mất khoảng 1,8 giây CPU, giọng Piper khoảng 2,5 giây, gần bằng thời gian đọc cả một đoạn.
- **FR-004**: Mọi việc chạy cùng lúc MUST dùng chung một bản mô hình, mỗi lời gọi một luồng.
- **FR-005**: Số từ không đọc được MUST được ghi vào log mà không kèm nội dung.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trên máy 4 nhân, video mẫu 5 phút xong trong 2 phút khi chạy một việc cùng lúc, trong 1 phút khi chạy bốn; ghi cả hai số trong PR.
- **SC-002**: Sau 20 việc, bộ nhớ của máy xử lý không quá 1,5 GB khi chạy một việc cùng lúc, không quá 3 GB khi chạy bốn.

## Assumptions

- Ngoài phạm vi: không thêm giọng hay ngôn ngữ mới.
- Ngoài phạm vi: không làm bộ nhớ đệm.
- Cần xong trước: #56 (Chép lời một tệp âm thanh tiếng Việt thành các câu có mốc thời gian).
- Cần xong trước: #57 (Đọc một câu tiếng Anh thành âm thanh).
- Cần xong trước: #42 (Đọc đủ số, chữ viết tắt và thuật ngữ, không bỏ sót từ).
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
