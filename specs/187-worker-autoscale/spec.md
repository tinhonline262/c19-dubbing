# Feature Specification: Tự thêm bớt máy xử lý theo hàng đợi

**Feature Branch**: `187-worker-autoscale`

**Issue**: [#187](https://github.com/tinhonline262/c19-dubbing/issues/187)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #187. Người dùng dồn vào buổi tối và cuối tuần. Thuê đủ máy cho lúc cao điểm thì phí, thuê ít thì phải chờ. Máy xử lý không giữ trạng thái nên thêm bớt lúc nào cũng được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tự thêm bớt máy xử lý theo hàng đợi (Priority: P1)

Là khách hàng, tối chủ nhật tôi vẫn có video trong thời gian như ngày thường.

**Why this priority**: Đây là cách tăng sức làm mà không tăng chi phí cố định.

**Independent Test**: Nhà cung cấp giả và đồng hồ giả; thử thật với trần 2 máy.

**Acceptance Scenarios**:

1. **Given** việc chờ quá 5 phút, **When** tới lượt kiểm, **Then** thêm một máy, máy tự nối và nhận việc.
2. **Given** hết việc 10 phút, **When** tới lượt kiểm, **Then** bớt về mức tối thiểu.
3. **Given** chạm trần chi phí của ngày, **When** hàng đợi vẫn dài, **Then** không thêm máy, có cảnh báo.

### Edge Cases

- Máy tạo lỗi, không nối vào được: tự hủy sau 10 phút, không để tính tiền mãi.
- Script bị chạy hai lần cùng lúc: không thêm gấp đôi.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Tổng chi phí mỗi ngày MUST NOT vượt trần đã đặt.
- **FR-002**: Bớt máy MUST NOT làm mất việc đang chạy.
- **FR-003**: Tắt tính năng MUST đưa về số máy cố định trong 5 phút.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Giả lập một tối cao điểm: thời gian chờ p95 dưới 10 phút, chi phí trong trần.

## Assumptions

- Ngoài phạm vi: không dùng Kubernetes.
- Ngoài phạm vi: không thêm máy quá trần chi phí dù hàng đợi dài.
- Cần xong trước: #185 (Cấp và thu hồi khóa riêng cho từng máy xử lý).
- Cần xong trước: #165 (Gom log về một chỗ và cảnh báo khi có chuyện).
- Cần xong trước: #169 (Chia lượt để video dài không chặn video của người khác).
