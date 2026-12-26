# Feature Specification: Nghiệm thu sửa lời, xem sớm và chia sẻ

**Feature Branch**: `151-phase-3-acceptance`

**Issue**: [#151](https://github.com/tinhonline262/c19-dubbing/issues/151)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #151. Đây là cổng của Phase 3. Kiểm trên production với giảng viên và sinh viên thật, và đo thử nghiệm TN7 về thời gian tới lúc bấm xem được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghiệm thu sửa lời, xem sớm và chia sẻ (Priority: P1)

Là owner, tôi biết sinh viên xem được bài mà không phải hỏi gì.

**Why this priority**: Qua cổng này thì sản phẩm dùng được cho người ngoài nhóm.

**Independent Test**: Bảng kết quả với bằng chứng cho từng tiêu chí.

**Acceptance Scenarios**:

1. **Given** giảng viên sửa một câu, **When** chờ, **Then** có bản mới trong 1 phút.
2. **Given** sinh viên mở link trên điện thoại, **When** bấm phát, **Then** xem được, không cần hướng dẫn.
3. **Given** link bị thu hồi khi đang xem, **When** xem tiếp, **Then** mất quyền xem ngay.

### Edge Cases

- Sinh viên dùng máy cũ không phát được: ghi loại máy và trình duyệt.
- Video HEVC trên máy không có bộ giải mã: ghi riêng, không tính là trượt cổng, vì #203 làm ở Phase 5.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tiêu chí MUST có bằng chứng là số liệu hoặc ảnh chụp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Sửa một câu có bản mới trong 1 phút.
- **SC-002**: Thu hồi link: mất quyền xem ngay.
- **SC-003**: Năm sinh viên xem được trên điện thoại của họ.

## Assumptions

- Ngoài phạm vi: không ghi tên hay nội dung bài giảng vào issue.
- Cần xong trước: #148 (Sửa lời tiếng Việt chép sai, hệ thống dịch lại câu đó).
- Cần xong trước: #144 (Cho mỗi người một bảng thuật ngữ riêng khi dịch).
- Cần xong trước: #145 (Làm lại video với giọng khác mà không phải chép lời và dịch lại).
- Cần xong trước: #150 (Tải lại đúng video cũ thì có kết quả ngay).
- Cần xong trước: #146 (Giữ tiếng gốc nhỏ bên dưới giọng tiếng Anh).
- Cần xong trước: #147 (Xem bản tiếng Anh ngay khi video còn đang xử lý).
- Cần xong trước: #149 (Nhận báo vi phạm và gỡ link chia sẻ).
