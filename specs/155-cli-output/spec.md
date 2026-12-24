# Feature Specification: Hiện đúng ở màn hình hẹp, trong pipe và trong script

**Feature Branch**: `155-cli-output`

**Issue**: [#155](https://github.com/tinhonline262/c19-dubbing/issues/155)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #155. Cùng một lệnh có thể chạy trên cửa sổ 80 cột, ghi ra tệp, hoặc nằm trong script của máy khác. Mã màu và thanh tiến độ lọt vào tệp log làm hỏng log, còn script thì cần JSON và mã thoát rõ ràng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Hiện đúng ở màn hình hẹp, trong pipe và trong script (Priority: P1)

Là người viết script, tôi dựa được vào mã thoát và JSON, không phải đọc chữ.

**Why this priority**: Đây là cổng của Phase 4.

**Independent Test**: Chạy mọi lệnh ở 80 cột, 100 cột, trong pipe, và so với tệp mẫu.

**Acceptance Scenarios**:

1. **Given** cửa sổ 80 cột, **When** `c19 list`, **Then** không dòng nào bị xuống dòng.
2. **Given** `c19 list > ds.txt`, **When** mở tệp, **Then** không có mã màu.
3. **Given** `c19 watch <job> --json`, **When** đọc từng dòng, **Then** mỗi dòng là một JSON hợp lệ.

### Edge Cases

- Tên video có dấu tiếng Việt và chữ rộng: căn cột vẫn đúng.
- Windows PowerShell cũ: không hiện ký tự lạ.
- Đổi cỡ cửa sổ khi đang chạy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Đầu ra không phải màn hình MUST NOT chứa mã màu hay ký tự điều khiển.
- **FR-002**: Mã thoát MUST đúng bảng đã công bố.
- **FR-003**: Lỗi MUST in ra stderr, kết quả ra stdout.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Ca thử so tệp mẫu đạt ở 80 cột, 100 cột và pipe cho mọi lệnh.

## Assumptions

- Ngoài phạm vi: không làm giao diện toàn màn hình.
- Ngoài phạm vi: không dịch nội dung `--json`: tên trường giữ tiếng Anh như REST.
- Cần xong trước: #154 (Xem tiến độ và tải kết quả bằng dòng lệnh).
