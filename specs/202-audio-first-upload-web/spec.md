# Feature Specification: Tách tiếng ngay trong trình duyệt và gửi trước

**Feature Branch**: `202-audio-first-upload-web`

**Issue**: [#202](https://github.com/tinhonline262/c19-dubbing/issues/202)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #202. Máy chủ đã nhận được tiếng trước. Trình duyệt phải lấy được dải tiếng ra khỏi video mà không tải thư viện nặng và không làm đơ trang.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tách tiếng ngay trong trình duyệt và gửi trước (Priority: P1)

Là giảng viên, tôi thấy bài đã bắt đầu được lồng tiếng khi thanh tải lên mới chạy được một chút.

**Why this priority**: Thiếu nửa này thì phần máy chủ không ai dùng tới.

**Independent Test**: Playwright với mạng bóp còn 20 Mbps; thử tay trên iPhone và Android thật.

**Acceptance Scenarios**:

1. **Given** video MP4 5 phút, mạng 20 Mbps, **When** bấm tải lên, **Then** thấy chép lời bắt đầu khi hình mới gửi dưới 20%.
2. **Given** định dạng thư viện không đọc được, **When** bấm tải lên, **Then** tải theo cách thường, không báo lỗi.
3. **Given** mất mạng khi đang gửi hình, **When** mạng trở lại, **Then** gửi tiếp phần hình, phần lồng tiếng không phải làm lại.

### Edge Cases

- Tệp 300 MB trên điện thoại ít bộ nhớ: đọc theo luồng, không nạp cả tệp.
- Dải tiếng không phải AAC, ví dụ PCM trong tệp MOV: chép nguyên được thì chép, không thì tải theo cách thường.
- Video nhiều dải tiếng: lấy đúng dải mà máy chủ sẽ dùng, là dải đầu tiên.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang MUST vẫn phản hồi trong lúc tách tiếng.
- **FR-002**: Hỏng ở bước tách tiếng MUST NOT chặn việc tải lên.
- **FR-003**: Trang khác MUST NOT tải thêm mã của Mediabunny.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mạng 20 Mbps, video 5 phút: từ lúc bấm tải tới lúc xem được trong 60 giây.
- **SC-002**: Bộ nhớ thêm khi tách một tệp 300 MB không quá 100 MB.

## Assumptions

- Ngoài phạm vi: không mã hóa lại tiếng hay hình trong trình duyệt.
- Ngoài phạm vi: không dùng `ffmpeg.wasm`: nặng hàng chục MB.
- Ngoài phạm vi: không đổi cách gửi tiếp khi rớt mạng.
- Cần xong trước: #201 (Nhận tiếng trước, xử lý trong lúc hình còn đang tải lên).
- Cần xong trước: #45 (Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng).
- Cần xong trước: #87 (Chặn mã lạ và chặn nhúng khung trên trang web).
- Cần xong trước: #96 (Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR).
