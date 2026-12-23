# Feature Specification: Lưu và đọc tệp qua một kho chung trên đĩa

**Feature Branch**: `034-artifact-store-local`

**Issue**: [#34](https://github.com/tinhonline262/c19-dubbing/issues/34)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #34. Video, âm thanh và phụ đề đều phải lưu lại giữa các bước. Mọi phần lưu tệp qua một interface tên `ArtifactStore`, để sau này đổi sang kho trên cloud mà không sửa phần còn lại. Issue này làm bản lưu trên đĩa.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lưu và đọc tệp qua một kho chung trên đĩa (Priority: P1)

Là máy điều phối, tôi cất và lấy lại đúng từng byte của mọi tệp.

**Why this priority**: Mất tệp là mất công của người dùng.

**Independent Test**: Chạy bộ ca thử hợp đồng trên thư mục tạm.

**Acceptance Scenarios**:

1. **Given** một tệp vừa ghi xong, **When** đọc lại, **Then** trùng từng byte và SHA-256.
2. **Given** đọc từ vị trí 1.000, **When** lấy dữ liệu, **Then** nhận đúng phần còn lại.
3. **Given** đang ghi thì lỗi, **When** tìm tệp, **Then** không thấy tệp dở.

### Edge Cases

- Khóa tệp có `../` hoặc đường dẫn tuyệt đối: bị từ chối.
- Xóa tệp không tồn tại: không lỗi.
- Đĩa đầy: báo lỗi rõ và dọn tệp tạm.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Kho MUST không bao giờ để lộ tệp ghi dở.
- **FR-002**: Kho MUST chặn mọi đường dẫn ra ngoài thư mục gốc.
- **FR-003**: Tệp không tồn tại MUST được báo theo cùng một cách ở mọi bản cài đặt.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ghi và đọc tệp 300 MB mà bộ nhớ dùng thêm không quá 32 MB.
- **SC-002**: Bộ ca thử hợp đồng có ít nhất 8 ca.

## Assumptions

- Ngoài phạm vi: không làm bản S3: việc đó thuộc #58.
- Ngoài phạm vi: không viết API HTTP.
