# Feature Specification: Chuẩn bị phòng đo: bốn laptop, mạng dây, tốc độ riêng từng máy

**Feature Branch**: `126-measurement-prep`

**Issue**: [#126](https://github.com/tinhonline262/c19-dubbing/issues/126)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #126. Bốn laptop chỉ gom được cùng lúc trong vài ngày trước Tết, và từ ngày 4/2 không đo thêm được nữa. Buổi đo phải bắt đầu với máy đã cài xong, mạng đã thử và công cụ đã chạy qua một lượt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chuẩn bị phòng đo: bốn laptop, mạng dây, tốc độ riêng từng máy (Priority: P1)

Là người đo, tôi ngồi xuống là đo được ngay, không mất buổi sáng để cài máy.

**Why this priority**: Thiếu một ngày đo là thiếu số liệu cho phần chấm nặng nhất.

**Independent Test**: Mỗi thí nghiệm chạy thử một lượt ngắn và ra đủ cột.

**Acceptance Scenarios**:

1. **Given** bốn máy đã nối dây, **When** chạy `lab-check.sh` trên từng máy, **Then** không máy nào báo lỗi.
2. **Given** cùng một việc chép lời và đọc, **When** chạy riêng trên từng laptop, **Then** có bảng tốc độ của ba máy.
3. **Given** mỗi thí nghiệm, **When** chạy thử một lượt, **Then** CSV đủ cột, không phải sửa công cụ trong buổi đo.

### Edge Cases

- Chỉ có ba laptop: đo với một và hai máy xử lý, ghi rõ trong báo cáo.
- Laptop nóng lên và chạy chậm dần: cắm sạc, nghỉ giữa các lượt, ghi nhiệt độ nếu xem được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cả bốn máy MUST chạy đúng một mã commit.
- **FR-002**: Tốc độ riêng của từng laptop MUST được ghi trước TN1.
- **FR-003**: Tài khoản dùng để đo MUST đủ credit cho mọi lượt của buổi.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chênh lệch tốc độ giữa ba máy xử lý được đo và ghi lại.
- **SC-002**: Cả năm thí nghiệm chạy thử được một lượt trước ngày 1/2.

## Assumptions

- Ngoài phạm vi: không sửa mã trong buổi đo; gặp lỗi thì ghi lại, sửa sau và đo lại cả cấu hình đó.
- Ngoài phạm vi: không đo qua Tailscale hay Wi-Fi công cộng.
- Cần xong trước: #125 (Nghiệm thu nhiều máy trên bốn laptop).
- Không bắt đầu trước ngày 30/01/2027.
