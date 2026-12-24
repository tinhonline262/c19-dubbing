# Feature Specification: Lập hồ sơ chuyển dữ liệu cá nhân ra nước ngoài

**Feature Branch**: `162-cross-border-dossier`

**Issue**: [#162](https://github.com/tinhonline262/c19-dubbing/issues/162)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #162. Bước dịch gửi phần chữ chép từ video tới Gemini ở nước ngoài, và nếu chuyển kho tệp lên cloud thì cả video cũng ra ngoài. Điều 20 Luật 91/2025/QH15 yêu cầu hồ sơ đánh giá tác động khi chuyển dữ liệu cá nhân ra nước ngoài, nộp trong 60 ngày kể từ ngày bắt đầu chuyển. Đồng hồ có thể đã chạy từ lúc mời người dùng thật đầu tiên ở #71. Đây là cách hiểu của nhóm, phải có người chuyên môn xác nhận.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lập hồ sơ chuyển dữ liệu cá nhân ra nước ngoài (Priority: P1)

Là owner, tôi không mở bán khi còn thiếu một thủ tục bắt buộc.

**Why this priority**: Làm sau khi đã có khách thì vừa muộn vừa rủi ro.

**Independent Test**: Có câu trả lời bằng văn bản của người có chuyên môn.

**Acceptance Scenarios**:

1. **Given** bảng luồng dữ liệu đã đủ, **When** người có chuyên môn xem, **Then** có kết luận phải làm gì, trước ngày nào.
2. **Given** thêm một dịch vụ ngoài mới, **When** xem lại bảng, **Then** biết có phải cập nhật hồ sơ không.

### Edge Cases

- Quy định đổi trước ngày mở bán: ghi ngày kiểm và xem lại.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bảng luồng dữ liệu MUST khớp với trang quyền riêng tư.
- **FR-002**: Ngày bắt đầu chuyển dữ liệu thật và hạn nộp MUST được ghi lại.
- **FR-003**: Kết luận MUST có người có chuyên môn xác nhận.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Mọi dịch vụ ngoài đang dùng đều có trong bảng.

## Assumptions

- Ngoài phạm vi: không tự kết luận về pháp lý trong issue.
- Ngoài phạm vi: không đưa hồ sơ có thông tin cá nhân vào repo.
- Cần xong trước: #85 (Thêm trang Điều khoản sử dụng và Quyền riêng tư).
