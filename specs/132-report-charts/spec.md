# Feature Specification: Dựng mọi biểu đồ và bảng của báo cáo từ CSV bằng một lệnh

**Feature Branch**: `132-report-charts`

**Issue**: [#132](https://github.com/tinhonline262/c19-dubbing/issues/132)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #132. Số liệu nằm rải ở nhiều tệp CSV. Chép tay vào Word thì dễ sai và không ai kiểm lại được. Một lệnh dựng lại mọi hình từ CSV giúp số trong báo cáo luôn khớp số đã đo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Dựng mọi biểu đồ và bảng của báo cáo từ CSV bằng một lệnh (Priority: P1)

Là người viết báo cáo, tôi đổi một tệp CSV rồi chạy lại là mọi hình tự cập nhật.

**Why this priority**: Hình sai số liệu là lỗi dễ bị hỏi nhất khi bảo vệ.

**Independent Test**: Đổi một số trong bản sao của CSV và thấy hình đổi theo.

**Acceptance Scenarios**:

1. **Given** đủ CSV của năm thí nghiệm, **When** chạy lệnh, **Then** ra đủ hình và bảng.
2. **Given** thiếu CSV của một thí nghiệm, **When** chạy lệnh, **Then** báo thiếu tệp nào, các hình khác vẫn ra.
3. **Given** một dòng CSV thiếu mã commit, **When** chạy lệnh, **Then** dòng đó bị loại và được nêu tên.

### Edge Cases

- Tên trục và chú thích bằng tiếng Việt: phông phải có đủ dấu.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi hình trong báo cáo MUST dựng lại được bằng một lệnh từ CSV trong repo.
- **FR-002**: Số liệu thiếu mã commit hoặc cấu hình máy MUST NOT được vẽ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chạy lại trên máy khác ra đúng các hình đó.

## Assumptions

- Ngoài phạm vi: không sửa số trong CSV.
- Ngoài phạm vi: không dùng màu làm cách phân biệt duy nhất: báo cáo có thể in đen trắng.
- Cần xong trước: #127 (Đo thêm máy thì nhanh hơn bao nhiêu (TN1)).
- Cần xong trước: #129 (Đo lời lệch hình bao nhiêu ở ba chế độ (TN2)).
- Cần xong trước: #130 (Đo kênh LDTP trên mạng thật và chụp Wireshark (TN3, TN6)).
- Cần xong trước: #131 (Đo mất một máy giữa chừng thì bao lâu làm tiếp (TN4)).
- Cần xong trước: #22 (Đo độ chính xác chép lời và tốc độ xử lý trên giọng người thật).
- Không bắt đầu trước ngày 03/02/2027.
