# Feature Specification: Cho người dùng xem số dư credit và báo sớm khi không đủ

**Feature Branch**: `093-credit-balance`

**Issue**: [#93](https://github.com/tinhonline262/c19-dubbing/issues/93)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #93. Hệ thống trừ credit theo độ dài video. Người dùng cần thấy mình còn bao nhiêu, video sắp tải tốn bao nhiêu, và không phải tải 300 MB lên rồi mới biết là không đủ.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho người dùng xem số dư credit và báo sớm khi không đủ (Priority: P1)

Là giảng viên, tôi biết còn bao nhiêu credit và video này tốn bao nhiêu trước khi tải.

**Why this priority**: Bị từ chối sau khi đã tải xong là trải nghiệm tệ nhất.

**Independent Test**: Đặt số dư nhỏ ở chế độ `dev` rồi chọn một video dài hơn.

**Acceptance Scenarios**:

1. **Given** số dư 12, chọn video 5 phút, **When** mở hộp thoại tải lên, **Then** thấy "Tốn 5 credit, còn lại 7".
2. **Given** số dư 3, chọn video 5 phút, **When** bấm tải lên, **Then** nút bị khóa kèm giải thích; gọi thẳng API thì nhận 402.
3. **Given** vừa có job hỏng được hoàn credit, **When** mở trang Credit, **Then** thấy dòng trừ và dòng hoàn, mới nhất trước.

### Edge Cases

- Trình duyệt không đọc được độ dài, ví dụ tệp MKV: bỏ phần ước tính, vẫn cho tải.
- Khai độ dài ngắn hơn thật: job vẫn bị trừ đúng, hoặc vào `FAILED` nếu không đủ.
- Video đã xóa: lịch sử ghi "Video đã xóa".

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Người dùng MUST thấy số credit sẽ tốn trước khi bấm tải.
- **FR-002**: Người dùng MUST chỉ xem được credit của mình.
- **FR-003**: Mỗi dòng lịch sử MUST nói rõ vì sao credit đổi.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Số dư trên màn hình đổi trong 5 giây sau khi job bị trừ hoặc được hoàn.
- **SC-002**: Trang dùng được ở bề rộng 375 px.

## Assumptions

- Ngoài phạm vi: không làm nút mua credit: việc đó thuộc #138.
- Ngoài phạm vi: không dùng độ dài do trình duyệt gửi để trừ: số trừ thật tính từ video đã tách.
- Cần xong trước: #89 (Trừ credit theo phút video và tự hoàn khi job không xong).
- Cần xong trước: #38 (Cho dashboard dùng dữ liệu thật và màn hình đăng nhập).
- Cần xong trước: #62 (Nhận video tải lên từng phần, đứt mạng thì gửi tiếp).
- Cần xong trước: #45 (Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng).
