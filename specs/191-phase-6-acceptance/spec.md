# Feature Specification: Nghiệm thu mở rộng: nhiều máy, nhiều ngôn ngữ, tiện ích

**Feature Branch**: `191-phase-6-acceptance`

**Issue**: [#191](https://github.com/tinhonline262/c19-dubbing/issues/191)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #191. Đây là cổng của Phase 6: kiểm lại toàn bộ với tải thật và với các tính năng mới cùng bật.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nghiệm thu mở rộng: nhiều máy, nhiều ngôn ngữ, tiện ích (Priority: P1)

Là owner, tôi biết hệ thống lớn lên được mà không phải viết lại.

**Why this priority**: Qua cổng này thì mới quảng bá rộng.

**Independent Test**: Bảng kết quả với bằng chứng cho từng tiêu chí.

**Acceptance Scenarios**:

1. **Given** có khách đang dùng, **When** tắt một máy điều phối, **Then** không ai báo lỗi.
2. **Given** tối cao điểm, **When** theo dõi, **Then** máy được thêm rồi bớt đúng luật.

### Edge Cases

- Thử hỏng giữa giờ có khách: có bước quay lui viết sẵn.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mọi tiêu chí MUST có bằng chứng.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tắt một máy điều phối: 0 job mất, tiến độ vẫn cập nhật trong 1 giây.
- **SC-002**: Thời gian chờ p95 dưới 10 phút trong tối cao điểm.
- **SC-003**: Tiện ích cài được từ cửa hàng, p95 độ lệch dưới 200 ms.

## Assumptions

- Ngoài phạm vi: không thử trên tệp hay tài khoản của khách mà không báo.
- Cần xong trước: #186 (Chạy hai máy điều phối sau Nginx, tắt một máy không ai hay).
- Cần xong trước: #187 (Tự thêm bớt máy xử lý theo hàng đợi).
- Cần xong trước: #179 (Đưa tiện ích lên Chrome Web Store).
- Cần xong trước: #189 (Khảo sát điều khoản và nguồn phụ đề của các trang học trực tuyến).
- Cần xong trước: #190 (Thêm tiếng Nhật chỉ bằng cấu hình).
- Cần xong trước: #188 (Lồng tiếng Việt cho video tiếng Anh).
