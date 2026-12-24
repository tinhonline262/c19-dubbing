# Feature Specification: Ghi lại mỗi khâu của job mất bao lâu và máy nào làm

**Feature Branch**: `119-stage-times`

**Issue**: [#119](https://github.com/tinhonline262/c19-dubbing/issues/119)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #119. Muốn biết thêm máy có nhanh hơn không, và khâu nào là chỗ nghẽn, thì phải đo từng khâu chứ không chỉ tổng thời gian. Số liệu này dùng cho báo cáo, và để trả lời người dùng vì sao video xong chậm.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ghi lại mỗi khâu của job mất bao lâu và máy nào làm (Priority: P1)

Là người làm thí nghiệm, tôi biết đúng khâu nào nhanh lên khi thêm máy.

**Why this priority**: Thí nghiệm TN1 và phần đối chiếu định luật Amdahl cần số liệu này.

**Independent Test**: Chạy 20 job bằng động cơ giả, cộng các khâu và so với tổng thời gian.

**Acceptance Scenarios**:

1. **Given** job 10 đoạn đã xong, **When** gọi API, **Then** tổng các khâu nối tiếp khớp tổng thời gian của job.
2. **Given** một đoạn phải giao lại, **When** gọi API, **Then** thấy cả hai lần, lần đầu có `outcome` là `EXPIRED`.
3. **Given** job bị xóa, **When** gọi API, **Then** 404, số liệu bị xóa theo.

### Edge Cases

- Máy điều phối khởi động lại giữa chừng: khâu đang dở tính cả lúc ngừng và được đánh dấu.
- Job dịch lại: khâu dịch có hai dòng.
- Đoạn đầu được đọc khi job còn đang dịch: khâu của job tính theo trạng thái nên không chồng nhau, còn việc đọc là dòng riêng.
- Lần giao hết hạn: `endedAt` là đúng lúc hết hạn mượn, không phải lúc bị quét thấy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Số liệu MUST được ghi cho mọi job, không cần bật gì thêm.
- **FR-002**: Số liệu MUST NOT chứa lời giảng hay tên video.
- **FR-003**: Khoảng thời gian MUST đo bằng đồng hồ của máy điều phối.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Với 20 job giả, tổng các khâu lệch dưới 1% so với tổng thời gian job.

## Assumptions

- Ngoài phạm vi: không dùng giờ của máy xử lý: đồng hồ các máy lệch nhau.
- Ngoài phạm vi: không thêm Prometheus hay Grafana.
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
