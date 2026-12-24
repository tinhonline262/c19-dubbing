# Feature Specification: Chạy hệ thống trên bốn laptop bằng hai tệp Compose

**Feature Branch**: `122-four-laptop-compose`

**Issue**: [#122](https://github.com/tinhonline262/c19-dubbing/issues/122)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #122. Đồ án đo trên bốn máy: một máy điều phối và ba máy xử lý. Tài liệu có bản nháp hai tệp Compose nhưng chưa chạy thử. Cài được trong vài phút thì buổi đo mới không mất cả ngày vào việc cài đặt.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chạy hệ thống trên bốn laptop bằng hai tệp Compose (Priority: P1)

Là thành viên nhóm, tôi biến laptop của mình thành máy xử lý trong 15 phút.

**Why this priority**: Mọi thí nghiệm nhiều máy đều bắt đầu từ bước này.

**Independent Test**: Một người không viết phần này làm theo tài liệu trên máy của mình.

**Acceptance Scenarios**:

1. **Given** laptop mới cài Docker, **When** làm theo `docs/lab.md`, **Then** máy đó nhận việc trong 15 phút.
2. **Given** sai địa chỉ máy điều phối hoặc sai chứng chỉ, **When** chạy `lab-check.sh`, **Then** in đúng một dòng nói sai ở đâu.
3. **Given** `--scale worker=3`, **When** chạy một job, **Then** cả ba container đều nhận đoạn.

### Edge Cases

- Wi-Fi trường chặn các máy nối nhau: dùng điểm phát riêng, có hướng dẫn.
- Laptop ngủ khi gập máy: nhắc tắt chế độ ngủ trước khi đo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Thêm một máy xử lý MUST NOT phải sửa gì ở máy điều phối.
- **FR-002**: Máy điều phối của phòng đo MUST NOT chạy động cơ giả, và `lab-check.sh` MUST kiểm điều đó.
- **FR-003**: Máy xử lý MUST NOT giữ khóa kho tệp hay khóa LLM.
- **FR-004**: Mọi ảnh Docker MUST ghim phiên bản.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Hai người ngoài người viết làm theo tài liệu và chạy được mà không hỏi thêm.
- **SC-002**: Tắt một máy xử lý: việc được giao lại trong 40 giây.

## Assumptions

- Ngoài phạm vi: không dùng Swarm hay Kubernetes.
- Ngoài phạm vi: không đưa mô hình vào ảnh Docker.
- Ngoài phạm vi: không sửa `deploy/compose.prod.yml`.
- Cần xong trước: #116 (Mã hóa đường truyền giữa các máy bằng TLS).
- Cần xong trước: #48 (Chạy cả hệ thống trên máy cá nhân bằng một lệnh).
- Cần xong trước: #65 (Tách và ghép video thật trong chuỗi job).
- Cần xong trước: #66 (Chép lời và đọc tiếng Anh thật trong chuỗi job).
