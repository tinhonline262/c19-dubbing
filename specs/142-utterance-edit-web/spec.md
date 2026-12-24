# Feature Specification: Sửa lời ngay trong bảng câu và nghe lại tại chỗ

**Feature Branch**: `142-utterance-edit-web`

**Issue**: [#142](https://github.com/tinhonline262/c19-dubbing/issues/142)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #142. API sửa lời đã có. Người dùng cần sửa ngay cạnh video đang xem, biết câu mình viết có vừa chỗ trống không, và gom vài câu rồi mới bấm đọc lại một lần.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sửa lời ngay trong bảng câu và nghe lại tại chỗ (Priority: P1)

Là giảng viên, tôi vừa xem vừa sửa, không phải mở trang khác.

**Why this priority**: Sửa khó thì người dùng bỏ qua lỗi, hoặc bỏ luôn sản phẩm.

**Independent Test**: Ca thử cho phần gom câu; thử tay chỉ bằng bàn phím.

**Acceptance Scenarios**:

1. **Given** đang xem ở câu 12, **When** sửa câu đó và bấm đọc lại, **Then** bản mới phát tiếp từ đúng câu 12.
2. **Given** gõ câu dài hơn chỗ trống, **When** nhìn bộ đếm, **Then** thấy báo câu sẽ đọc nhanh hơn, vẫn gửi được.
3. **Given** sửa hai câu rồi tải lại trang, **When** quay lại, **Then** trình duyệt đã hỏi trước khi bỏ phần chưa gửi.

### Edge Cases

- Phiên hết hạn khi đang sửa: chữ đã gõ không mất.
- Hai tab cùng sửa một video: tab gửi sau nhận báo đang sửa dở.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Chữ chưa gửi MUST NOT mất khi gửi hỏng.
- **FR-002**: Mọi thao tác MUST làm được bằng bàn phím và đọc được bằng trình đọc màn hình.
- **FR-003**: Lời có ký tự `<` MUST hiện nguyên chữ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ lúc bấm "Sửa" tới lúc gửi xong một câu không quá 4 lần bấm.

## Assumptions

- Ngoài phạm vi: không tự gửi khi người dùng còn đang gõ.
- Ngoài phạm vi: không làm lịch sử nhiều phiên bản: chỉ có bản máy dịch và bản hiện tại.
- Cần xong trước: #139 (Sửa bản dịch rồi chỉ đọc lại đoạn có câu vừa sửa).
- Cần xong trước: #96 (Thử tự động cả luồng người dùng bằng trình duyệt trong mọi PR).
