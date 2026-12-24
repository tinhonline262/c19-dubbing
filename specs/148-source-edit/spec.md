# Feature Specification: Sửa lời tiếng Việt chép sai, hệ thống dịch lại câu đó

**Feature Branch**: `148-source-edit`

**Issue**: [#148](https://github.com/tinhonline262/c19-dubbing/issues/148)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #148. Nhiều câu dịch sai là do bước chép lời nghe nhầm, nhất là thuật ngữ tiếng Anh nằm trong câu tiếng Việt. Người dạy sửa lại câu tiếng Việt thì dễ hơn tự viết câu tiếng Anh.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sửa lời tiếng Việt chép sai, hệ thống dịch lại câu đó (Priority: P1)

Là giảng viên không giỏi tiếng Anh, tôi sửa câu tiếng Việt và để máy dịch lại.

**Why this priority**: Sửa đúng gốc của lỗi, không bắt người dùng phải giỏi tiếng Anh.

**Independent Test**: LLM giả; chạy lại bốn ca PI với câu do người dùng nhập.

**Acceptance Scenarios**:

1. **Given** câu tiếng Việt bị chép sai, **When** sửa rồi gửi, **Then** câu tiếng Anh được dịch lại và đọc lại.
2. **Given** đã chạm trần chi phí tháng, **When** gửi, **Then** báo chưa dịch được lúc này, câu cũ giữ nguyên.
3. **Given** sửa cả hai cột của một câu, **When** gửi, **Then** giữ câu tiếng Anh do người dùng viết, không dịch đè.

### Edge Cases

- Câu sửa chứa câu lệnh cho LLM: vẫn chỉ được dịch như lời giảng.
- LLM lỗi sau mọi lần thử: job về `DONE` với bản cũ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Câu do người dùng nhập MUST được coi là dữ liệu không tin cậy như lời trong video.
- **FR-002**: Câu người dùng đã tự viết bằng tiếng Anh MUST NOT bị dịch đè.
- **FR-003**: Mỗi lần sửa MUST tính vào trần chi phí LLM của tháng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Sửa một câu tiếng Việt của video 5 phút: có bản mới trong 1 phút.
- **SC-002**: Bốn ca PI-1 đến PI-4 đạt với câu nhập tay.

## Assumptions

- Ngoài phạm vi: không dịch lại cả bài.
- Ngoài phạm vi: không tự học từ câu đã sửa: thuật ngữ dùng lại nhiều lần thì để ở #144.
- Cần xong trước: #142 (Sửa lời ngay trong bảng câu và nghe lại tại chỗ).
- Cần xong trước: #91 (Dừng dịch khi chạm trần chi phí LLM của tháng).
