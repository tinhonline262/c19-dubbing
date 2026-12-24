# Feature Specification: Chuyển kho tệp sang S3 trên cloud, quay lui được

**Feature Branch**: `164-s3-cloud-migration`

**Issue**: [#164](https://github.com/tinhonline262/c19-dubbing/issues/164)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #164. Mọi video đang nằm trên một ổ đĩa của một server. Hỏng ổ là mất hết video của khách, và đĩa đầy là ngừng nhận việc. Kho S3 trên cloud giữ nhiều bản sao và không giới hạn dung lượng; mã đã nói đúng giao thức S3 nên chủ yếu là chuyển dữ liệu an toàn.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chuyển kho tệp sang S3 trên cloud, quay lui được (Priority: P1)

Là khách hàng, tôi không mất video khi một ổ đĩa hỏng.

**Why this priority**: Nhận tiền rồi thì không được để dữ liệu của khách nằm trên một ổ đĩa.

**Independent Test**: Chuyển giữa hai SeaweedFS trong ca thử, cắt ngang giữa chừng rồi chạy lại.

**Acceptance Scenarios**:

1. **Given** kho cũ có 500 tệp, **When** chạy công cụ, **Then** kho mới có đủ 500 tệp, đúng SHA-256.
2. **Given** đang chuyển dở, **When** người dùng mở video cũ, **Then** vẫn xem được.
3. **Given** kho mới lỗi trong ngày đầu, **When** quay lui, **Then** không mất tệp nào đã tải lên sau khi chuyển.

### Edge Cases

- Tệp bị người dùng xóa trong lúc đang chép: không được sống lại ở kho mới.
- Kho mới hỏng ngay ngày đầu: đổi hai địa chỉ cho nhau là quay lui xong, không phải chép ngược.
- Kho cloud chậm: thời hạn và thử lại đọc từ cấu hình.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Kho MUST NOT cho truy cập công khai.
- **FR-002**: Xóa video MUST xóa ở cả hai kho trong lúc chuyển.
- **FR-003**: Khóa cloud MUST chỉ có quyền trên đúng kho của C19.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chuyển xong mà không phải dừng hệ thống.
- **SC-002**: Mở video ở kho mới không chậm hơn kho cũ quá 500 ms.

## Assumptions

- Ngoài phạm vi: không cho trình duyệt tải thẳng từ kho: mọi tệp vẫn đi qua máy điều phối.
- Ngoài phạm vi: không xóa kho cũ trước 14 ngày.
- Ngoài phạm vi: phần tạo tài khoản cloud do owner làm.
- Cần xong trước: #58 (Lưu tệp vào kho S3 tự chạy (SeaweedFS)).
- Cần xong trước: #64 (Tải kết quả về, dịch lại khi lỗi và xóa hẳn video).
- Cần xong trước: #162 (Lập hồ sơ chuyển dữ liệu cá nhân ra nước ngoài).
