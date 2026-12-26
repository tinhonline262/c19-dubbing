# Feature Specification: Đọc đủ số, chữ viết tắt và thuật ngữ, không bỏ sót từ

**Feature Branch**: `042-speech-text-normalizer`

**Issue**: [#42](https://github.com/tinhonline262/c19-dubbing/issues/42)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #42. Bộ đọc tiếng Anh tra từ trong một từ điển và im lặng bỏ qua từ không có. Khi thử ngày 23/12/2026, "TCP", "GPU", "2026", "mutex" và cả "or" đều bị bỏ, nên câu nghe thiếu chữ. Cần chuẩn hóa câu trước khi đọc.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đọc đủ số, chữ viết tắt và thuật ngữ, không bỏ sót từ (Priority: P1)

Là sinh viên quốc tế, tôi nghe đủ mọi thuật ngữ và con số trong bài giảng.

**Why this priority**: Bài giảng kỹ thuật toàn chữ viết tắt và số; mất chúng thì câu sai nghĩa.

**Independent Test**: Đưa danh sách câu có sẵn qua lớp này và kiểm mọi từ đều tra được trong từ điển.

**Acceptance Scenarios**:

1. **Given** câu "In 2026, 3 machines process 1500 packets in 2.5 seconds.", **When** chuẩn hóa, **Then** mọi con số thành chữ tiếng Anh.
2. **Given** câu "TCP sends a byte stream or a datagram.", **When** chuẩn hóa, **Then** không từ nào nằm ngoài từ điển.
3. **Given** câu có tên riêng lạ như "Dijkstra", **When** chuẩn hóa, **Then** từ được đọc theo chữ cái và được đếm.

### Edge Cases

- Số thập phân, phần trăm, số có dấu phẩy hàng nghìn, năm.
- Chữ viết tắt số nhiều như "GPUs".
- Câu chỉ có ký hiệu.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Hệ thống MUST NOT bỏ từ nào mà không ghi nhận.
- **FR-002**: Mọi từ đưa vào mô hình MUST có trong từ điển: gặp từ lạ, thư viện ghi nguyên từ đó ra stderr, tức là lời giảng lọt vào log.
- **FR-003**: Hệ thống MUST đọc được số nguyên tới một tỷ và số thập phân.
- **FR-004**: Từ điển bổ sung MUST là tệp dữ liệu, thêm từ không phải sửa mã.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Không còn từ bị bỏ qua trên bộ 30 câu kỹ thuật trong ca thử.
- **SC-002**: Bộ câu gồm cả 8 câu đã gây lỗi khi thử.

## Assumptions

- Ngoài phạm vi: không dùng thư viện `piper-phonemize`: giấy phép GPL-3.0 không hợp với dự án MIT.
- Ngoài phạm vi: không ghi nội dung câu vào log, chỉ ghi số lượng.
- Ngoài phạm vi: không gọi mô hình.
- Cần xong trước: #39 (Tải đủ mô hình AI bằng một lệnh).
