# Feature Specification: Đo máy chủ chịu được bao nhiêu người cùng lúc

**Feature Branch**: `172-rest-load-test`

**Issue**: [#172](https://github.com/tinhonline262/c19-dubbing/issues/172)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #172. Trước khi mở cho người lạ, phải biết server gãy ở đâu và lúc nào, để đặt trần đăng ký mỗi ngày cho đúng thay vì đoán.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo máy chủ chịu được bao nhiêu người cùng lúc (Priority: P1)

Là owner, tôi biết nên cho bao nhiêu người vào trong tuần đầu.

**Why this priority**: Đặt giới hạn sai thì hoặc sập, hoặc bỏ phí khách.

**Independent Test**: Chạy hai lần liên tiếp và so kết quả.

**Acceptance Scenarios**:

1. **Given** 50 người cùng xem dashboard, **When** chạy 5 phút, **Then** p95 dưới 500 ms, không lỗi.
2. **Given** tăng tới lúc gãy, **When** đọc báo cáo, **Then** biết con số và nguyên nhân.
3. **Given** 100 kết nối SSE mở cùng lúc, **When** gọi API khác, **Then** không chậm thêm quá 200 ms.

### Edge Cases

- Lớp proxy phía trước giới hạn trước cả ứng dụng: đo riêng cả hai đường.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Kết quả MUST kèm mã commit và cấu hình server.
- **FR-002**: Thử tải MUST NOT gửi gì tới Gemini, Google hay Paddle.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Có một con số về số người dùng đồng thời an toàn, kèm bằng chứng.

## Assumptions

- Ngoài phạm vi: không chạy trên production.
- Ngoài phạm vi: không đo khâu AI: phần đó đã đo ở #127.
- Ngoài phạm vi: không dùng cho LDTP: đã có #28.
- Cần xong trước: #69 (Giới hạn dung lượng, số job và tự xóa sau 7 ngày).
- Cần xong trước: #21 (Bật tự động đưa bản mới lên staging).
- Cần xong trước: #98 (Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard).
