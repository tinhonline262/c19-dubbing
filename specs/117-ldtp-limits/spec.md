# Feature Specification: Giữ máy điều phối đứng vững khi nhiều máy cùng gửi tệp

**Feature Branch**: `117-ldtp-limits`

**Issue**: [#117](https://github.com/tinhonline262/c19-dubbing/issues/117)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #117. Khi 50 kết nối cùng gửi, bộ nhớ và ổ đĩa của máy điều phối là chỗ gãy đầu tiên: đọc nhanh hơn ghi thì dữ liệu dồn trong bộ nhớ. Máy chủ phải tự hãm bên gửi và từ chối rõ ràng khi quá sức, thay vì sập.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Giữ máy điều phối đứng vững khi nhiều máy cùng gửi tệp (Priority: P1)

Là owner, tôi thấy hệ thống chậm lại khi đông, chứ không thấy nó chết.

**Why this priority**: Thiếu phần này thì thử tải 50 client chỉ đo được lúc nào máy hết bộ nhớ.

**Independent Test**: Bộ ghi đĩa giả có độ trễ, 50 bên gửi cùng lúc với bộ nhớ Java 256 MB.

**Acceptance Scenarios**:

1. **Given** đĩa ghi chậm, 10 bên cùng gửi, **When** chạy 1 phút, **Then** bộ nhớ không vượt 256 MB, không mất byte nào.
2. **Given** đã đủ số kết nối tối đa, **When** có kết nối mới, **Then** nhận `E30` rồi bị đóng, các kết nối cũ không ảnh hưởng.
3. **Given** đĩa còn dưới mức tối thiểu, **When** gửi tệp mới, **Then** nhận `E30`, bên đang tải về vẫn chạy.

### Edge Cases

- Kết nối mở rồi không gửi gì: bị đóng theo thời hạn đã có, không giữ chỗ mãi.
- Bên gửi nhận `E30`: chờ rồi thử lại, không thử dồn dập.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bộ nhớ dùng cho phần nhận tệp MUST có trần, không tăng theo số kết nối.
- **FR-002**: Mọi mức MUST đọc từ cấu hình.
- **FR-003**: Quá tải MUST được báo bằng mã lỗi, MUST NOT đóng im lặng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 50 bên gửi cùng lúc với `-Xmx256m`: không lỗi bộ nhớ, đủ 50 tệp đúng SHA-256.

## Assumptions

- Ngoài phạm vi: không giới hạn băng thông từng bên.
- Ngoài phạm vi: không sửa bảng mã lỗi của giao thức.
- Cần xong trước: #25 (Cho máy xử lý gửi kết quả về máy điều phối qua LDTP).
