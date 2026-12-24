# Feature Specification: Thử tải kênh LDTP với 50 client và xuất CSV

**Feature Branch**: `028-ldtp-load-test`

**Issue**: [#28](https://github.com/tinhonline262/c19-dubbing/issues/28)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #28. Báo cáo phải chứng minh giao thức nhóm tự viết chịu được nhiều bên gửi cùng lúc và nối lại được khi đứt. Cần một công cụ tạo ra 1, 10, 50 client giả, đo và ghi lại kết quả theo cách người khác lặp lại được.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Thử tải kênh LDTP với 50 client và xuất CSV (Priority: P1)

Là người viết báo cáo, tôi có số liệu thật về giao thức, kèm đủ thông tin để người khác đo lại.

**Why this priority**: Phần giao thức được chấm nặng nhất, và không có số liệu thì không chứng minh được gì.

**Independent Test**: Chạy với máy điều phối trên cùng máy, cố tình làm hỏng một byte để thấy công cụ báo lỗi.

**Acceptance Scenarios**:

1. **Given** 50 client, mỗi client 5 MB, **When** chạy, **Then** 50 tệp đúng SHA-256, không lỗi giao thức.
2. **Given** client ngắt ở 50%, **When** nối lại, **Then** CSV ghi số byte gửi lại, không quá 2 MiB.
3. **Given** một byte bị sai trên đường truyền, **When** chạy, **Then** công cụ báo lỗi và thoát với mã khác 0.

### Edge Cases

- Máy chạy thử hết cổng hoặc hết bộ nhớ: báo là lỗi của máy đo, không ghi thành lỗi giao thức.
- Lượt đầu chậm vì máy ảo Java chưa nóng: bỏ lượt đầu và ghi rõ trong CSV.
- Cây làm việc còn thay đổi chưa commit: mã commit có thêm `-dirty`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi dòng CSV MUST có mã commit, cấu hình máy và kiểu mạng.
- **FR-002**: Công cụ MUST kiểm SHA-256 của từng tệp.
- **FR-003**: Thời gian MUST đo bằng đồng hồ của một máy.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 50 client cùng lúc: 0 lỗi giao thức trong 3 lần chạy liên tiếp.
- **SC-002**: Ngắt ở 25%, 50%, 90%: gửi lại tối đa 2 MiB mỗi lần.

## Assumptions

- Ngoài phạm vi: không đo trong CI: CI chỉ chạy bản nhỏ 5 client để biết công cụ còn chạy.
- Ngoài phạm vi: không thử tải REST: việc đó thuộc #172.
- Ngoài phạm vi: không vẽ biểu đồ: việc đó thuộc #132.
- Cần xong trước: #26 (Nối lại kênh LDTP sau khi đứt mạng, gửi lại không quá 2 MiB).
- Cần xong trước: #117 (Giữ máy điều phối đứng vững khi nhiều máy cùng gửi tệp).
- Cần xong trước: #116 (Mã hóa đường truyền giữa các máy bằng TLS).
