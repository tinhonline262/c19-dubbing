# Feature Specification: Lưu job vào database để khởi động lại không mất

**Feature Branch**: `054-job-store`

**Issue**: [#54](https://github.com/tinhonline262/c19-dubbing/issues/54)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #54. Job là một lần lồng tiếng một video. Hiện chưa có database nào; nếu chỉ giữ trong bộ nhớ thì khởi động lại là mất hết. Phase 1 dùng H2, database nhỏ chạy ngay trong ứng dụng và lưu ra một tệp.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lưu job vào database để khởi động lại không mất (Priority: P1)

Là người dùng, tôi vẫn thấy video của mình sau khi hệ thống khởi động lại.

**Why this priority**: Mất trạng thái là mất niềm tin của người dùng đầu tiên.

**Independent Test**: Ghi job, đóng ứng dụng, mở lại và đọc.

**Acceptance Scenarios**:

1. **Given** có một job đã lưu, **When** đóng rồi mở lại database, **Then** job còn nguyên trạng thái, đoạn và câu.
2. **Given** hai luồng cùng đổi trạng thái một job, **When** chạy đồng thời, **Then** chỉ một luồng thành công.

### Edge Cases

- Đổi trạng thái không hợp lệ: bị từ chối, dữ liệu không đổi.
- Xóa job: đoạn và câu của nó cũng mất.
- Lời có mọi ký tự Unicode.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi truy vấn liệt kê và tìm MUST nhận chủ sở hữu làm tham số.
- **FR-002**: Đổi trạng thái MUST kiểm trạng thái hiện tại trong cùng câu lệnh.
- **FR-003**: Migration MUST chạy được trên cả H2 và PostgreSQL.

### Key Entities

- **jobs**, **segments**, **speech_groups**, **utterances**: theo [`job-states.md`](../../specs/047-design-docs-update/contracts/job-states.md).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Bộ ca thử hợp đồng đạt trên cả bản giả và bản H2.
- **SC-002**: Liệt kê 1.000 job của một người trong 100 ms.

## Assumptions

- Ngoài phạm vi: không dùng JPA hay Hibernate.
- Ngoài phạm vi: không lưu nội dung tệp trong database.
- Ngoài phạm vi: không viết API HTTP.
- Cần xong trước: #31 (Khai các kiểu dữ liệu dùng chung về video, đoạn và câu).
