# Feature Specification: Tiện ích xử lý đúng bài đang làm, chưa có bản Anh và máy chủ mất kết nối

**Feature Branch**: `177-extension-states`

**Issue**: [#177](https://github.com/tinhonline262/c19-dubbing/issues/177)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #177. Không phải bài nào cũng đã có bản tiếng Anh. Tiện ích phải nói rõ tình trạng và luôn để người xem quay về được tiếng gốc.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tiện ích xử lý đúng bài đang làm, chưa có bản Anh và máy chủ mất kết nối (Priority: P1)

Là người xem, tôi không bao giờ bị kẹt ở một video im lặng.

**Why this priority**: Trường hợp hỏng xảy ra thường hơn trường hợp đẹp.

**Independent Test**: Máy chủ giả trả lần lượt bốn trạng thái và ngắt giữa chừng.

**Acceptance Scenarios**:

1. **Given** bài đang làm, xong 2 phút, **When** xem tới phút thứ 2, **Then** chờ tối đa 5 giây rồi về tiếng gốc.
2. **Given** tắt máy chủ khi đang nghe, **When** nghe tiếp, **Then** tiếng gốc trở lại trong 1 giây.
3. **Given** bài chưa có bản Anh, **When** bấm nút, **Then** mở trang C19 ở thẻ mới, video đang xem vẫn chạy.

### Edge Cases

- Bài vừa xong khi đang xem: nút tự đổi, không phải tải lại trang.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mất máy chủ MUST NOT làm video gốc ngừng phát hay mất tiếng.
- **FR-002**: Tiện ích MUST NOT tự gọi API nào làm mất credit.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Bốn trạng thái đều có ca thử và ảnh chụp.

## Assumptions

- Ngoài phạm vi: không gửi lồng tiếng từ tiện ích: trình duyệt không có tệp gốc, và việc đó cần đăng nhập.
- Ngoài phạm vi: không che các nút của trình phát gốc.
- Cần xong trước: #176 (Giữ tiếng Anh khớp hình khi tua, dừng và đổi tốc độ).
