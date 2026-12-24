# Feature Specification: Đưa tiện ích lên Chrome Web Store

**Feature Branch**: `179-extension-publish`

**Issue**: [#179](https://github.com/tinhonline262/c19-dubbing/issues/179)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #179. Cài bằng Load unpacked chỉ hợp với người trong nhóm. Muốn sinh viên dùng thì tiện ích phải có trên cửa hàng của Chrome, và Google duyệt trước.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đưa tiện ích lên Chrome Web Store (Priority: P1)

Là sinh viên, tôi cài tiện ích bằng một lần bấm.

**Why this priority**: Không có trên cửa hàng thì gần như không ai cài.

**Independent Test**: Cài từ cửa hàng trên một máy sạch.

**Acceptance Scenarios**:

1. **Given** gói đã nộp, **When** Google duyệt, **Then** cài được từ cửa hàng.
2. **Given** bị từ chối vì một quyền, **When** sửa và nộp lại, **Then** được duyệt.

### Edge Cases

- Bản mới bị giữ lại duyệt lâu: máy chủ vẫn phải chạy với tiện ích bản cũ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi quyền MUST có lý do ghi trong mô tả.
- **FR-002**: Bản trên cửa hàng MUST build từ thẻ trong CI.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tiện ích công khai trên cửa hàng.

## Assumptions

- Ngoài phạm vi: không xin quyền rộng để dành cho sau này.
- Cần xong trước: #178 (Nghe tiếng Anh trên video YouTube của chính mình).
- Cần xong trước: #85 (Thêm trang Điều khoản sử dụng và Quyền riêng tư).
