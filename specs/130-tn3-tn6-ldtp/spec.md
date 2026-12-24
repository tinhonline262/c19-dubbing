# Feature Specification: Đo kênh LDTP trên mạng thật và chụp Wireshark (TN3, TN6)

**Feature Branch**: `130-tn3-tn6-ldtp`

**Issue**: [#130](https://github.com/tinhonline262/c19-dubbing/issues/130)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #130. Số đo trên một máy chỉ cho biết phần mềm chạy đúng. Báo cáo cần số đo trên mạng thật giữa các laptop, và ảnh chụp cho thấy đúng các khung mà nhóm tự thiết kế.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo kênh LDTP trên mạng thật và chụp Wireshark (TN3, TN6) (Priority: P1)

Là giảng viên chấm, tôi thấy giao thức chạy đúng như bảng thiết kế.

**Why this priority**: Phần giao thức tự viết là yêu cầu bắt buộc của đề bài.

**Independent Test**: Đọc 16 byte đầu trong ảnh và khớp với bảng khung.

**Acceptance Scenarios**:

1. **Given** 50 client qua dây, **When** đo, **Then** có thông lượng, p95 và số lỗi.
2. **Given** 50 client qua Wi-Fi, **When** đo, **Then** so được với mạng dây, có giải thích chênh lệch.
3. **Given** ảnh ở cổng 9001, **When** đối chiếu bảng khung, **Then** từng trường đúng vị trí và độ dài.

### Edge Cases

- Wi-Fi của trường chặn máy nối nhau: dùng điểm phát riêng và ghi rõ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng CSV MUST có mã commit, cấu hình máy và kiểu mạng.
- **FR-002**: Mỗi cấu hình MUST chạy đủ 3 lần và lấy trung vị.
- **FR-003**: Lượt hỏng MUST được giữ trong CSV kèm lý do.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 50 client: 0 lỗi giao thức ở cả hai loại mạng.
- **SC-002**: Gửi lại không quá 2 MiB sau mỗi lần ngắt.
- **SC-003**: Có ít nhất năm ảnh khung đã chú thích.

## Assumptions

- Ngoài phạm vi: không chụp gói có dữ liệu của người khác trên cùng mạng.
- Ngoài phạm vi: không đưa token thật vào ảnh.
- Cần xong trước: #126 (Chuẩn bị phòng đo: bốn laptop, mạng dây, tốc độ riêng từng máy).
- Cần xong trước: #28 (Thử tải kênh LDTP với 50 client và xuất CSV).
- Cần xong trước: #116 (Mã hóa đường truyền giữa các máy bằng TLS).
- Không bắt đầu trước ngày 01/02/2027.
