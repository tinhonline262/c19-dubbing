# Feature Specification: Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng

**Feature Branch**: `045-upload-web`

**Issue**: [#45](https://github.com/tinhonline262/c19-dubbing/issues/45)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #45. Nút "Tải video lên" trong dashboard hiện chỉ hiện hướng dẫn dùng công cụ dòng lệnh. Issue này thay bằng hộp thoại chọn tệp, hiện tiến độ và tự gửi tiếp khi mạng trở lại.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tải video lên ngay trên dashboard, có tiến độ và gửi tiếp khi rớt mạng (Priority: P1)

Là giảng viên, tôi kéo video vào trang và thấy nó đang tải lên tới đâu.

**Why this priority**: Người dùng Phase 1 chỉ dùng trình duyệt.

**Independent Test**: Ca thử `node --test` với máy chủ giả; thử tay bằng cách tắt mạng trong DevTools.

**Acceptance Scenarios**:

1. **Given** tệp 20 MB hợp lệ, đã đánh dấu xác nhận, **When** bấm tải lên, **Then** thanh tiến độ chạy tới 100% rồi mở trang của job.
2. **Given** mất mạng 10 giây giữa chừng, **When** mạng trở lại, **Then** tự gửi tiếp từ chỗ dừng.
3. **Given** chưa đánh dấu xác nhận quyền, **When** bấm tải lên, **Then** nút không bấm được.
4. **Given** tệp 400 MB, **When** chọn tệp, **Then** báo quá giới hạn, không gửi gì.

### Edge Cases

- Phiên hết hạn khi đang tải: báo đăng nhập lại.
- Người dùng bấm hủy.
- Đóng tab khi đang tải: trình duyệt hỏi lại.
- Dùng bàn phím và trình đọc màn hình.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Người dùng MUST thấy phần trăm và dung lượng đã gửi.
- **FR-002**: Hệ thống MUST tự thử lại tối đa 5 lần trước khi báo lỗi.
- **FR-003**: Người dùng MUST xác nhận có quyền dùng video trước khi tải.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tắt mạng rồi bật lại: gửi lại không quá 8 MB.
- **SC-002**: Dùng được chỉ bằng bàn phím.

## Assumptions

- Ngoài phạm vi: không thêm thư viện tải tệp.
- Ngoài phạm vi: không viết phần máy chủ: dùng hàm `fetch` giả trong ca thử, theo [`rest.md`](../../specs/047-design-docs-update/contracts/rest.md).
- Ngoài phạm vi: không giữ tiến độ sau khi đóng trang.
