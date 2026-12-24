# Feature Specification: Xem bản tiếng Anh ngay khi video còn đang xử lý

**Feature Branch**: `147-hls-player`

**Issue**: [#147](https://github.com/tinhonline262/c19-dubbing/issues/147)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #147. Máy chủ đã phát được phần xong trước. Trang chi tiết cần một trình phát biết phần nào nghe được, chờ khi tới chỗ chưa xong, và chuyển êm sang bản hoàn chỉnh.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Xem bản tiếng Anh ngay khi video còn đang xử lý (Priority: P1)

Là giảng viên, tôi bấm xem ngay thay vì ngồi nhìn thanh tiến độ.

**Why this priority**: Nửa còn lại của tính năng xem sớm; thiếu nó thì phần máy chủ vô ích.

**Independent Test**: Danh sách phát giả dài ra dần; thử tay với mạng bị bóp còn 3 Mbps.

**Acceptance Scenarios**:

1. **Given** job đang đọc, 2 phút đầu đã xong, **When** bấm phát, **Then** nghe được ngay, thấy mốc 2:00.
2. **Given** đang xem gần hết phần đã xong, **When** tới mốc đó, **Then** dừng chờ, có đoạn mới thì phát tiếp.
3. **Given** job xong khi đang xem, **When** tiếp tục xem, **Then** không bị nhảy về đầu.

### Edge Cases

- Tua quá phần đã xong: đưa về mốc cuối nghe được.
- Mất mạng 10 giây: nối lại và phát tiếp.
- Trình duyệt không hỗ trợ: báo chờ xong rồi xem.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Trang MUST ghi rõ phần nào đã nghe được tiếng Anh.
- **FR-002**: Đổi sang bản hoàn chỉnh MUST NOT làm mất vị trí đang xem.
- **FR-003**: Trang khác MUST NOT tải thêm mã của trình phát.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc bấm phát tới lúc có tiếng dưới 2 giây trên mạng 20 Mbps.
- **SC-002**: Xem trọn một job đang chạy không quá một lần dừng khi có 2 máy xử lý.

## Assumptions

- Ngoài phạm vi: không tự viết trình phát.
- Ngoài phạm vi: không nạp hls.js ở trang khác.
- Cần xong trước: #141 (Phát được phần đã lồng xong khi job còn đang chạy).
- Cần xong trước: #87 (Chặn mã lạ và chặn nhúng khung trên trang web).
