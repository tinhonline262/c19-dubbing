# Feature Specification: Bỏ cột mô hình và thêm liên kết tới spec trong Excel nhật ký AI

**Feature Branch**: `074-ai-log-spec-links`

**Issue**: [#74](https://github.com/tinhonline262/c19-dubbing/issues/74)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #74. Bảng Excel nhật ký AI đang có cột tên mô hình mà báo cáo không cần. Cột spec chỉ ghi tên thư mục nên người đọc phải tự đi tìm tệp. Owner muốn bỏ cột đầu và bấm được vào spec.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bỏ cột mô hình và thêm liên kết tới spec trong Excel nhật ký AI (Priority: P1)

Là người đọc báo cáo, tôi bấm vào một dòng nhật ký và xem được spec của việc đó.

**Why this priority**: Nhật ký chỉ có ích khi đối chiếu được với yêu cầu ban đầu.

**Independent Test**: Xuất Excel từ một spec giả, đọc lại liên kết bằng thư viện bảng tính.

**Acceptance Scenarios**:

1. **Given** có log của spec `007-demo`, **When** xuất Excel rồi bấm ô spec, **Then** mở đúng `specs/007-demo/spec.md` trên nhánh `main`.
2. **Given** log có ghi tên mô hình, **When** xuất Excel, **Then** không trang nào có cột hay giá trị tên mô hình.

### Edge Cases

- Nhiều dòng cùng một spec: mọi dòng đều bấm được.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi dòng của cả hai trang MUST có liên kết tới tệp spec của nó.
- **FR-002**: Excel MUST NOT chứa tên mô hình.
- **FR-003**: Dữ liệu trong `ai-log.jsonl` MUST giữ nguyên.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi dòng có liên kết đúng, kiểm bằng ca thử.
- **SC-002**: Bảng mở được bằng phần mềm bảng tính mà không có cảnh báo.

## Assumptions

- Ngoài phạm vi: không đổi `ai-log.jsonl`: trường `model` vẫn được ghi như cũ.
- Ngoài phạm vi: không đổi lệnh `append` và `check`.
- Cần xong trước: #72 (Ghi nhật ký AI cho từng task và xuất ra Excel sau mỗi lần merge).
