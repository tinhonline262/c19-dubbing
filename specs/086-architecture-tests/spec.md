# Feature Specification: Chặn vi phạm kiến trúc ngay trong CI

**Feature Branch**: `086-architecture-tests`

**Issue**: [#86](https://github.com/tinhonline262/c19-dubbing/issues/86)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #86. Kiến trúc của dự án quy định lõi không biết Spring, và các phần bên ngoài không gọi thẳng nhau. Hiện chỉ có tài liệu và vài ca thử nhỏ giữ các luật này. Khi nhiều người và AI cùng viết mã, luật sẽ bị phá dần mà không ai thấy.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chặn vi phạm kiến trúc ngay trong CI (Priority: P1)

Là người duyệt PR, tôi không phải dò bằng mắt xem ai gọi nhầm tầng.

**Why this priority**: Càng làm sớm càng rẻ: lúc này chưa có mã nào phải sửa.

**Independent Test**: Viết một lớp cố tình vi phạm cho từng luật và thấy ca thử bắt được.

**Acceptance Scenarios**:

1. **Given** một lớp trong gói `web` gọi thẳng `JdbcClient`, **When** chạy `./mvnw test`, **Then** ca thử thất bại, nêu tên lớp và luật.
2. **Given** thêm bản cài đặt cho một port chưa có ca thử hợp đồng, **When** chạy ca thử, **Then** thất bại và nêu tên port.
3. **Given** mã hiện tại, **When** chạy ca thử, **Then** đạt.

### Edge Cases

- Gói chưa có lớp nào: luật vẫn đạt, không báo lỗi.
- Mã sinh ra từ `.proto`: không áp luật đặt tên.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi luật trong tài liệu MUST có đúng một ca thử.
- **FR-002**: Thông báo lỗi MUST nêu luật bị vi phạm và lớp vi phạm.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mỗi luật có một ví dụ cố tình vi phạm chứng minh nó bắt được lỗi.
- **SC-002**: Thời gian build tăng dưới 10 giây.

## Assumptions

- Ngoài phạm vi: không đổi mã đang có, trừ chỗ vi phạm luật.
- Ngoài phạm vi: không thêm luật ngoài danh sách, không đặt ngưỡng độ phủ.
- Ngoài phạm vi: không thêm gì vào `core/pom.xml`: luật cho `core` đặt trong ca thử của `coordinator`.
