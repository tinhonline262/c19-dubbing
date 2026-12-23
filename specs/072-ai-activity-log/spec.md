# Feature Specification: Ghi nhật ký AI cho từng task và xuất ra Excel sau mỗi lần merge

**Feature Branch**: `072-ai-activity-log`

**Issue**: [#72](https://github.com/tinhonline262/c19-dubbing/issues/72)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #72. Báo cáo của đề tài cần nhật ký dùng AI: làm task nào, sửa tệp gì, dùng mô hình gì, kết quả ra sao và ai đã duyệt. Ghi tay về sau thì thiếu và không đúng. Mỗi task phải để lại một dòng ngay lúc làm xong, và bảng Excel được tạo lại mỗi khi có PR vào `main`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ghi nhật ký AI cho từng task và xuất ra Excel sau mỗi lần merge (Priority: P1)

Là người viết báo cáo, tôi mở một tệp Excel và thấy AI đã làm gì ở từng task, kèm tệp đã sửa và trạng thái duyệt.

**Why this priority**: Nhật ký AI là một mục bắt buộc của báo cáo và không dựng lại được về sau.

**Independent Test**: Ghi vài dòng log cho một spec giả, xuất Excel rồi mở bằng phần mềm bảng tính.

**Acceptance Scenarios**:

1. **Given** task `T004` có trong `tasks.md`, **When** chạy `append` với đủ thông tin, **Then** có đúng một dòng mới, trạng thái duyệt là `pending`.
2. **Given** task `T099` không có trong `tasks.md`, **When** chạy `append`, **Then** bị từ chối, tệp log không đổi.
3. **Given** `T004` đã đánh dấu xong nhưng chưa có log, **When** CI chạy trong PR, **Then** CI thất bại và nêu đúng task thiếu.
4. **Given** một PR có log được merge vào `main`, **When** workflow chạy, **Then** tệp Excel trên nhánh `ai-log` có thêm các dòng đó.
5. **Given** merge một PR không đổi log, **When** workflow chạy, **Then** không có commit mới trên nhánh `ai-log`.

### Edge Cases

- Task bị chặn rồi sau đó làm xong: có hai dòng, dòng sau là `done`.
- Tệp bị xóa trong task: vẫn ghi được vì git còn biết tệp đó.
- Nội dung bắt đầu bằng dấu `=`: Excel không được hiểu thành công thức.
- Một dòng JSONL bị hỏng: báo đúng tệp và số dòng.
- Hai lần merge sát nhau: lần sau ghi đủ dữ liệu của cả hai.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi task đã xong, bị chặn hoặc thất bại MUST có một dòng log riêng.
- **FR-002**: Hệ thống MUST từ chối log của task không có trong `tasks.md` và log có mô tả chung chung.
- **FR-003**: Trạng thái duyệt MUST mặc định là `pending`; chỉ người duyệt đổi nó.
- **FR-004**: Task đánh dấu xong mà thiếu log MUST làm CI thất bại.
- **FR-005**: Tệp Excel MUST được tạo lại từ toàn bộ log sau mỗi lần merge vào `main`.
- **FR-006**: Ghi log và xuất Excel MUST chạy được chỉ với Python 3, không cài thêm gì.

### Key Entities

- **Dòng log**: thời điểm, spec, số issue, pha, task, việc đã làm, trạng thái, tệp đã sửa, mô hình, nguồn prompt, trạng thái duyệt, người chạy.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Excel mở được bằng phần mềm bảng tính, có một trang chi tiết và một trang tổng hợp theo spec.
- **SC-002**: Xuất hai lần từ cùng dữ liệu cho hai tệp giống hệt nhau.
- **SC-003**: Từ lúc merge tới lúc Excel được cập nhật dưới 3 phút.

## Assumptions

- Ngoài phạm vi: không commit tệp Excel vào `main`: nhiều PR cùng sửa một tệp nhị phân sẽ xung đột.
- Ngoài phạm vi: không tự đánh dấu đã duyệt: cột duyệt luôn bắt đầu là `pending`.
- Ngoài phạm vi: không ghi lời giảng, khóa hay toàn văn prompt vào log.
