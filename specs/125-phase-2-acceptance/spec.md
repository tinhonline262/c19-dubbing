# Feature Specification: Nghiệm thu nhiều máy trên bốn laptop

**Feature Branch**: `125-phase-2-acceptance`

**Issue**: [#125](https://github.com/tinhonline262/c19-dubbing/issues/125)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #125. Đây là cổng của Phase 2. Mọi mảnh đã chạy riêng; giờ kiểm trên đúng bốn máy sẽ dùng để đo số liệu cho báo cáo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghiệm thu nhiều máy trên bốn laptop (Priority: P1)

Là owner, tôi biết chắc hệ thống chạy trên nhiều máy trước khi hẹn buổi đo chính thức.

**Why this priority**: Lỗi phát hiện ở buổi đo chính thức thì không còn ngày để sửa.

**Independent Test**: Bảng kết quả với bằng chứng cho từng tiêu chí.

**Acceptance Scenarios**:

1. **Given** 3 máy xử lý, video 5 phút, **When** chạy, **Then** xong trong 5 phút.
2. **Given** 3 máy đang chạy, **When** tắt một máy, **Then** việc được giao lại trong 40 giây, không mất đoạn nào.
3. **Given** đang gửi tệp, **When** ngắt mạng ở 50% rồi nối lại, **Then** gửi lại không quá 2 MiB.

### Edge Cases

- Chỉ mượn được ba laptop: đo với hai máy xử lý, ghi rõ và hẹn đo lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tiêu chí MUST có bằng chứng là CSV hoặc ảnh chụp.
- **FR-002**: Tiêu chí không đạt MUST có issue sửa trước buổi đo chính thức.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Video 5 phút xong trong 5 phút với 3 máy.
- **SC-002**: Độ lệch p95 không quá 800 ms.
- **SC-003**: Mất một máy: giao lại trong 40 giây, không mất đoạn nào.
- **SC-004**: Đứt mạng: gửi lại không quá 2 MiB.
- **SC-005**: 50 client cùng gửi: 0 lỗi giao thức.

## Assumptions

- Ngoài phạm vi: không đo đủ ba lần mỗi cấu hình: việc đó thuộc buổi đo chính thức, bắt đầu từ #126.
- Ngoài phạm vi: không đổi mốc nghiệm thu sau khi đã đo; muốn đổi thì owner ghi lý do trong issue.
- Cần xong trước: #28 (Thử tải kênh LDTP với 50 client và xuất CSV).
- Cần xong trước: #116 (Mã hóa đường truyền giữa các máy bằng TLS).
- Cần xong trước: #122 (Chạy hệ thống trên bốn laptop bằng hai tệp Compose).
- Cần xong trước: #118 (Viết ngắn lại câu dịch quá dài để lời khớp hình hơn).
- Cần xong trước: #120 (Cho người dùng chọn giọng đọc khi tải video lên).
- Cần xong trước: #121 (Chạy thí nghiệm bằng một lệnh và xuất CSV lặp lại được).
- Cần xong trước: #124 (Ghi lại bản dịch để chạy lại mà không gọi Gemini).
- Cần xong trước: #123 (Chặn PR làm hỏng hợp đồng gRPC đang dùng).
