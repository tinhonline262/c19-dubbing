# Feature Specification: Chạy một job từ đầu tới cuối bằng động cơ giả

**Feature Branch**: `059-job-pipeline`

**Issue**: [#59](https://github.com/tinhonline262/c19-dubbing/issues/59)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #59. Các mảnh đã có: hàng đợi, kho tệp, database, bộ dịch. Issue này nối chúng thành một chuỗi: tách, chép lời, dịch, đọc, ghép. Dùng động cơ giả để cả chuỗi chạy được trong vài giây mà không cần mô hình AI.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chạy một job từ đầu tới cuối bằng động cơ giả (Priority: P1)

Là người dùng, video của tôi tự đi qua mọi bước tới lúc xong.

**Why this priority**: Có khung chạy thông suốt thì các nhóm thay từng mảnh thật vào mà không chờ nhau.

**Independent Test**: Tạo job với tệp giả, chạy động cơ giả và chờ tới `DONE`.

**Acceptance Scenarios**:

1. **Given** job mới có 4 đoạn, **When** chạy với động cơ giả, **Then** job tới `DONE`, có video và hai phụ đề.
2. **Given** bộ dịch luôn lỗi, **When** chạy, **Then** job dừng ở `DEGRADED`, tải được phụ đề Việt.
3. **Given** job ở `DEGRADED`, bộ dịch chạy lại được, **When** bấm dịch lại, **Then** job tới `DONE`, không chép lời lại, không dịch lại câu đã có.
4. **Given** bộ dịch giả mới trả câu của đoạn 1 trên 4 đoạn, **When** chờ, **Then** đoạn 1 đã được giao đi đọc trong khi job còn ở `TRANSLATING`.
5. **Given** một việc hỏng quá 3 lần, **When** chạy, **Then** job vào `FAILED` kèm mã lý do.

### Edge Cases

- Các đoạn xong không theo thứ tự, kể cả đoạn đã đọc xong trước khi dịch hết bài.
- Đoạn không có câu nào: không tạo việc đọc.
- Video không có tiếng nói: job xong với phụ đề rỗng hoặc báo lỗi rõ, theo hợp đồng.
- Xóa job khi đang chạy: việc còn lại bị hủy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Job MUST chỉ đổi trạng thái theo hợp đồng.
- **FR-002**: Kết quả mỗi bước MUST được lưu trước khi tạo việc cho bước sau; bản dịch lưu theo từng đoạn.
- **FR-003**: Việc đọc của một đoạn MUST NOT chờ bản dịch của đoạn khác.
- **FR-004**: Lỗi của một job MUST NOT ảnh hưởng job khác.
- **FR-005**: Chế độ `dev` MUST chạy được cả chuỗi bằng động cơ giả; chế độ `prod` MUST NOT bật được chúng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Job giả 10 đoạn xong trong 5 giây trong ca thử.
- **SC-002**: Mười job chạy cùng lúc đều tới đúng trạng thái cuối.

## Assumptions

- Ngoài phạm vi: không gọi FFmpeg hay mô hình thật.
- Ngoài phạm vi: không viết API HTTP.
- Ngoài phạm vi: không làm bộ nhớ đệm.
- Cần xong trước: #34 (Lưu và đọc tệp qua một kho chung trên đĩa).
- Cần xong trước: #32 (Giao lại việc khi máy xử lý mất liên lạc).
- Cần xong trước: #54 (Lưu job vào database để khởi động lại không mất).
- Cần xong trước: #53 (Dịch các câu bằng Gemini và từ chối phản hồi sai).
- Cần xong trước: #35 (Tính chỗ trống, tốc độ đọc và độ lệch cho từng câu).
- Cần xong trước: #37 (Xuất phụ đề tiếng Việt và tiếng Anh dạng SRT).
