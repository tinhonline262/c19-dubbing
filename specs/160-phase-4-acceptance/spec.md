# Feature Specification: Nghiệm thu công cụ dòng lệnh và khóa API

**Feature Branch**: `160-phase-4-acceptance`

**Issue**: [#160](https://github.com/tinhonline262/c19-dubbing/issues/160)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #160. Đây là cổng của Phase 4: kiểm trên production bằng bản phát hành thật, từ máy của người ngoài nhóm.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghiệm thu công cụ dòng lệnh và khóa API (Priority: P1)

Là owner, tôi biết công cụ dùng được với người chưa từng thấy nó.

**Why this priority**: Qua cổng này thì mới giới thiệu công cụ trên trang web.

**Independent Test**: Bảng kết quả với bằng chứng cho từng tiêu chí.

**Acceptance Scenarios**:

1. **Given** người ngoài nhóm, **When** cài và tải một video, **Then** xong mà không cần hỏi.
2. **Given** khóa bị thu hồi khi đang gửi, **When** chờ, **Then** kết nối bị ngắt trong 1 phút.

### Edge Cases

- Máy của trường chặn cổng 9000: ghi lại, hướng dẫn dùng web.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tiêu chí MUST có bằng chứng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Thu hồi khóa có hiệu lực trong 1 phút.
- **SC-002**: Hiện đúng ở 80 và 100 cột; ghi ra tệp hoặc pipe thì không có mã màu.
- **SC-003**: Hai người ngoài nhóm tự dùng được.

## Assumptions

- Ngoài phạm vi: không ghi khóa hay email vào issue.
- Cần xong trước: #158 (Cài công cụ dòng lệnh bằng một tệp, không cần có sẵn Java).
- Cần xong trước: #159 (Mở cổng LDTP trên production cho công cụ dòng lệnh).
- Cần xong trước: #156 (Trang tài liệu API có ví dụ chạy được).
- Cần xong trước: #157 (Trang tạo và thu hồi khóa API).
