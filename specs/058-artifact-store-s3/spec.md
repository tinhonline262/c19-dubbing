# Feature Specification: Lưu tệp vào kho S3 tự chạy (SeaweedFS)

**Feature Branch**: `058-artifact-store-s3`

**Issue**: [#58](https://github.com/tinhonline262/c19-dubbing/issues/58)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #58. Bản production lưu tệp trong SeaweedFS, một kho tệp mã nguồn mở nói cùng giao thức với Amazon S3. Sau này chuyển lên cloud chỉ cần đổi địa chỉ và khóa.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lưu tệp vào kho S3 tự chạy (SeaweedFS) (Priority: P1)

Là owner, tôi chuyển kho tệp lên cloud mà không phải sửa mã.

**Why this priority**: Đĩa của một server sẽ đầy khi có nhiều video.

**Independent Test**: Chạy cùng bộ ca thử hợp đồng với bản lưu trên đĩa.

**Acceptance Scenarios**:

1. **Given** cấu hình `s3`, **When** chạy bộ ca thử hợp đồng, **Then** mọi ca đạt như bản trên đĩa.
2. **Given** kho đang tắt, **When** ghi tệp, **Then** báo lỗi trong thời hạn, không treo.

### Edge Cases

- Tệp lớn hơn 5 MB phải gửi nhiều phần.
- Khóa sai: báo lỗi mà không in khóa ra log.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Đổi loại kho MUST chỉ cần đổi cấu hình.
- **FR-002**: Khóa MUST đọc từ biến môi trường và MUST NOT vào log.
- **FR-003**: Mọi lời gọi MUST có thời hạn.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Bộ ca thử hợp đồng đạt trên cả hai bản cài đặt.
- **SC-002**: Ghi tệp 300 MB với 256 MB bộ nhớ Java.

## Assumptions

- Ngoài phạm vi: không cho trình duyệt hay máy xử lý truy cập kho trực tiếp.
- Ngoài phạm vi: không dùng tính năng riêng của SeaweedFS hay AWS.
- Cần xong trước: #34 (Lưu và đọc tệp qua một kho chung trên đĩa).
