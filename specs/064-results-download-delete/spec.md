# Feature Specification: Tải kết quả về, dịch lại khi lỗi và xóa hẳn video

**Feature Branch**: `064-results-download-delete`

**Issue**: [#64](https://github.com/tinhonline262/c19-dubbing/issues/64)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #64. Khi job xong, người dùng cần tải video tiếng Anh và hai phụ đề. Họ cũng phải xóa được dữ liệu của mình bất cứ lúc nào, và bấm dịch lại khi dịch vụ dịch bị lỗi.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tải kết quả về, dịch lại khi lỗi và xóa hẳn video (Priority: P1)

Là giảng viên, tôi tải bản tiếng Anh về và xóa video khi không cần nữa.

**Why this priority**: Đây là giá trị cuối cùng của sản phẩm và là quyền của người dùng với dữ liệu của họ.

**Independent Test**: Job giả đã xong: tải từng tệp, tua, rồi xóa.

**Acceptance Scenarios**:

1. **Given** job đã xong, **When** tải `dubbed.mp4`, **Then** nhận đủ tệp, tên có dấu tiếng Việt.
2. **Given** job ở `DEGRADED`, **When** tải kết quả, **Then** có video gốc và phụ đề Việt, không có video tiếng Anh.
3. **Given** bấm xóa và xác nhận, **When** xem danh sách, **Then** job biến mất, kho không còn tệp nào của job.
4. **Given** xóa job đang chạy, **When** bấm xóa, **Then** việc còn lại bị hủy, không có lỗi.

### Edge Cases

- Tên tệp ngoài danh sách cho phép: 404.
- Yêu cầu `Range` sai: 416.
- Kho lỗi giữa chừng khi xóa: lần dọn sau xóa nốt.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Người dùng MUST chỉ tải và xóa được job của mình.
- **FR-002**: Xóa MUST gỡ mọi tệp và mọi dòng dữ liệu của job.
- **FR-003**: Tệp MUST được trả với kiểu nội dung cố định, trình duyệt không tự đoán.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Xóa xong trong 5 giây với job 300 MB.
- **SC-002**: Tua video trong trình duyệt không phải tải lại từ đầu.

## Assumptions

- Ngoài phạm vi: không làm thùng rác hay khôi phục.
- Ngoài phạm vi: không làm link chia sẻ: việc đó thuộc #140.
- Cần xong trước: #59 (Chạy một job từ đầu tới cuối bằng động cơ giả).
- Cần xong trước: #60 (Xem danh sách job và tiến độ theo thời gian thực qua API).
- Cần xong trước: #38 (Cho dashboard dùng dữ liệu thật và màn hình đăng nhập).
