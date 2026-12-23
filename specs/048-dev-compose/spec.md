# Feature Specification: Chạy cả hệ thống trên máy cá nhân bằng một lệnh

**Feature Branch**: `048-dev-compose`

**Issue**: [#48](https://github.com/tinhonline262/c19-dubbing/issues/48)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #48. Hệ thống gồm máy điều phối (nhận video, giữ trạng thái), máy xử lý (chạy AI) và kho tệp SeaweedFS. Hiện chỉ có tệp Compose cho server, cần khóa thật và ảnh đã build sẵn, nên người mới không chạy thử được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chạy cả hệ thống trên máy cá nhân bằng một lệnh (Priority: P1)

Là người mới, tôi gõ một lệnh và có cả hệ thống chạy trên máy mình.

**Why this priority**: Issue nào cần nhiều dịch vụ cũng phải thử được trên máy cá nhân.

**Independent Test**: Clone sạch, chép `.env.example` thành `.env`, chạy lệnh và gọi kiểm tra sức khỏe.

**Acceptance Scenarios**:

1. **Given** máy có Docker, chưa có gì khác, **When** chép `.env.example` thành `.env` rồi `docker compose -f compose.dev.yml up`, **Then** ba dịch vụ chạy và máy điều phối trả lời kiểm tra sức khỏe.
2. **Given** đang chạy, **When** `docker compose -f compose.dev.yml down`, **Then** dừng hết, dữ liệu còn trong volume.

### Edge Cases

- Cổng 8080 đang bị chiếm: đổi được bằng biến trong `.env`.
- Chưa tải mô hình AI: máy xử lý vẫn khởi động và báo rõ thiếu gì.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Người dùng MUST chạy được cả ba dịch vụ bằng một lệnh.
- **FR-002**: Mọi cổng MUST chỉ mở trên `127.0.0.1`.
- **FR-003**: Mô hình AI MUST được gắn từ thư mục ngoài, không nằm trong ảnh.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Từ clone sạch tới lúc kiểm tra sức khỏe trả 200 chỉ cần 2 lệnh.
- **SC-002**: `.env.example` không chứa khóa thật.

## Assumptions

- Ngoài phạm vi: không sửa `deploy/compose.prod.yml`.
- Ngoài phạm vi: không đưa khóa thật vào `.env.example`.
