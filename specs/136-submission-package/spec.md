# Feature Specification: Đóng gói bài nộp chạy được trên máy khác

**Feature Branch**: `136-submission-package`

**Issue**: [#136](https://github.com/tinhonline262/c19-dubbing/issues/136)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #136. Người chấm giải nén tệp zip và chạy trên máy của họ, không có sẵn Java, FFmpeg hay mô hình AI. Bài nộp không chạy được thì mọi phần khác mất giá trị.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đóng gói bài nộp chạy được trên máy khác (Priority: P1)

Là giảng viên chấm, tôi chạy được bài nộp trong 15 phút.

**Why this priority**: Đây là thứ duy nhất người chấm thật sự cầm trong tay.

**Independent Test**: Người ngoài nhóm làm theo README trên máy của họ.

**Acceptance Scenarios**:

1. **Given** máy mới chỉ có Docker, **When** giải nén và chạy theo README, **Then** mở được dashboard và lồng tiếng xong bài mẫu.
2. **Given** máy không có Internet sau khi đã tải đủ tệp, **When** chạy bài mẫu với bản dịch đã ghi, **Then** vẫn ra video có tiếng Anh.
3. **Given** mở liên kết Drive ở cửa sổ ẩn danh, **When** tải về, **Then** tải được, không đòi quyền.

### Edge Cases

- Máy chấm dùng Windows: thử cả trên WSL 2.
- Mô hình không tải được vì địa chỉ gốc đổi: có bản dự phòng trên Drive.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Gói nộp MUST NOT chứa khóa, dữ liệu cá nhân hay video thật.
- **FR-002**: Gói MUST chạy được mà không cần khóa của nhóm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Hai máy khác nhau chạy được từ gói nộp trong 15 phút, không tính thời gian tải.

## Assumptions

- Ngoài phạm vi: không đưa khóa, email hay bài giảng thật vào gói.
- Ngoài phạm vi: không sửa mã sau khi đã gắn thẻ nộp, trừ lỗi làm gói không chạy; khi đó gắn thẻ `submission-2` và đóng gói lại.
- Cần xong trước: #133 (Viết báo cáo phần số liệu, nhật ký AI và hạn chế (mục 7 đến 10)).
- Cần xong trước: #122 (Chạy hệ thống trên bốn laptop bằng hai tệp Compose).
- Cần xong trước: #124 (Ghi lại bản dịch để chạy lại mà không gọi Gemini).
- Không bắt đầu trước ngày 15/02/2027.
