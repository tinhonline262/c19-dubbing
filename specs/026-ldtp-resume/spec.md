# Feature Specification: Nối lại kênh LDTP sau khi đứt mạng, gửi lại không quá 2 MiB

**Feature Branch**: `026-ldtp-resume`

**Issue**: [#26](https://github.com/tinhonline262/c19-dubbing/issues/26)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #26. Máy xử lý và máy điều phối sẽ nằm ở các máy khác nhau, nối qua Wi-Fi hoặc Internet, nên đứt kết nối là chuyện thường. Hiện đứt là phải gửi lại cả tệp. Giao thức đã có sẵn trường `offset` để tiếp tục; issue này làm cho nó chạy thật ở cả hai chiều.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nối lại kênh LDTP sau khi đứt mạng, gửi lại không quá 2 MiB (Priority: P1)

Là người dùng, tôi không mất thời gian gửi lại từ đầu khi Wi-Fi chập chờn.

**Why this priority**: Đây là chức năng F1 và thử nghiệm TN6 của đồ án, và là điều kiện để đặt máy xử lý ở xa.

**Independent Test**: Cắt kết nối bằng Toxiproxy ở 25%, 50%, 90% rồi so SHA-256.

**Acceptance Scenarios**:

1. **Given** gửi tệp 94 MB, đứt ở 50%, **When** nối lại, **Then** gửi lại không quá 2 MiB, SHA-256 hai đầu trùng nhau.
2. **Given** tải tệp về, đứt ở 90%, **When** nối lại, **Then** tải tiếp từ chỗ dừng, tệp đúng.
3. **Given** máy chủ khởi động lại giữa lúc nhận tệp, **When** bên gửi nối lại, **Then** tiếp tục từ số byte đã ghi xuống đĩa.
4. **Given** đứt quá 5 lần liền, **When** bên gửi, **Then** báo lỗi rõ, việc được trả lại hàng đợi.

### Edge Cases

- Tệp ở bên gửi đã đổi sau khi đứt: SHA-256 khác nên bắt đầu lại từ đầu.
- Hai kết nối cùng nối lại một lần gửi: chỉ một kết nối được ghi.
- Phần đã ghi bị hỏng: `HASH_MISMATCH`, gửi lại từ đầu đúng một lần.
- Tệp dở quá 24 giờ: bị dọn.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Lượng gửi lại sau mỗi lần đứt MUST NOT vượt 2 MiB.
- **FR-002**: Máy chủ MUST chỉ báo `offset` của phần đã ghi xuống đĩa.
- **FR-003**: Bên gửi có token hoặc `name` khác MUST NOT nối tiếp được vào tệp dở này.
- **FR-004**: Thời gian chờ và số lần thử MUST đọc từ cấu hình.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ngắt ở 25%, 50%, 90%, mỗi mức 3 lần: chín lần đều xong, mỗi lần gửi lại tối đa 2 MiB.
- **SC-002**: Tệp 500 MB đứt 5 lần vẫn đúng SHA-256.

## Assumptions

- Ngoài phạm vi: không thêm thông điệp mới vào giao thức.
- Ngoài phạm vi: không làm công cụ dòng lệnh: việc đó thuộc #27.
- Ngoài phạm vi: không đo với 50 client: việc đó thuộc #28.
- Cần xong trước: #25 (Cho máy xử lý gửi kết quả về máy điều phối qua LDTP).
