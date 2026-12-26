# Feature Specification: Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard

**Feature Branch**: `098-result-player`

**Issue**: [#98](https://github.com/tinhonline262/c19-dubbing/issues/98)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #98. Video xong rồi nhưng người dùng phải tải cả tệp về mới xem được, và không biết lời khớp với hình tới đâu. Độ lệch của từng câu là số liệu trọng tâm của đề tài, nên phải hiện cho người dùng thấy.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xem video đã lồng tiếng, phụ đề và độ lệch ngay trên dashboard (Priority: P1)

Là giảng viên, tôi xem ngay bản tiếng Anh và biết câu nào bị lệch hình.

**Why this priority**: Xem được kết quả tại chỗ là lúc người dùng thấy giá trị của sản phẩm.

**Independent Test**: Ca thử cho hàm đổi phụ đề; thử tay với một job đã xong ở chế độ `dev`.

**Acceptance Scenarios**:

1. **Given** job đã `DONE`, **When** mở trang chi tiết, **Then** xem được ngay, tua được, bật được phụ đề Anh.
2. **Given** đang xem ở giây 40, **When** chuyển sang tiếng gốc, **Then** vẫn ở giây 40.
3. **Given** bảng lời có 20 câu, **When** bấm câu thứ 5, **Then** video nhảy tới đúng câu đó.
4. **Given** job ở `DEGRADED`, **When** mở trang chi tiết, **Then** xem được video gốc với phụ đề Việt.

### Edge Cases

- Video không có câu nào.
- Định dạng gốc mà trình duyệt không phát được, ví dụ MKV: nói rõ và cho tải về.
- Video điện thoại dùng HEVC trên máy không có bộ giải mã: trình duyệt có thể chỉ phát tiếng, `videoWidth` bằng 0. Coi như không phát được.
- Lời có ký tự `<`: hiện nguyên chữ, không thành thẻ HTML.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Chỉ chủ của job MUST xem được lời và video.
- **FR-002**: Trang MUST hiện độ lệch của mọi câu đã đọc.
- **FR-003**: Trang MUST NOT để khung đen khi trình duyệt không giải mã được hình: nói rõ lý do và cho tải về.
- **FR-004**: Lời giảng MUST NOT vào log hay bộ nhớ đệm dùng chung.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc bấm phát tới lúc có hình dưới 2 giây trên mạng 20 Mbps.
- **SC-002**: Xem, tua, đổi phụ đề và nhảy câu được chỉ bằng bàn phím.

## Assumptions

- Ngoài phạm vi: không cho sửa lời: việc đó thuộc #142.
- Ngoài phạm vi: không phát khi video đang xử lý dở: việc đó thuộc #147.
- Ngoài phạm vi: không thêm thư viện trình phát.
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
