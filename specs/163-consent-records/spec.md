# Feature Specification: Lưu bằng chứng người dùng đã đồng ý điều khoản

**Feature Branch**: `163-consent-records`

**Issue**: [#163](https://github.com/tinhonline262/c19-dubbing/issues/163)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #163. Mở cho người lạ dùng thì phải chứng minh được họ đã đồng ý điều khoản, và đã biết phần chữ chép từ video được gửi tới dịch vụ dịch ở nước ngoài. Một dòng "tiếp tục nghĩa là đồng ý" không phải bằng chứng.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Lưu bằng chứng người dùng đã đồng ý điều khoản (Priority: P1)

Là người dùng, tôi biết dữ liệu của mình đi đâu và tự quyết định.

**Why this priority**: Thiếu bằng chứng này thì chưa nên mở cho người ngoài danh sách mời.

**Independent Test**: Đổi phiên bản văn bản trong cấu hình và đăng nhập lại.

**Acceptance Scenarios**:

1. **Given** đăng nhập lần đầu, **When** chưa chọn ô điều khoản, **Then** không vào được dashboard.
2. **Given** không đồng ý phần gửi ra nước ngoài, **When** bấm tải video, **Then** được giải thích vì sao chưa tải được.
3. **Given** văn bản có phiên bản mới, **When** đăng nhập lại, **Then** được hỏi lại đúng một lần.

### Edge Cases

- Người dùng cũ từ thời theo lời mời: được hỏi ở lần đăng nhập kế tiếp.
- Xóa tài khoản: giữ bằng chứng theo mã tài khoản, không còn email.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi lần đồng ý hay rút lại MUST có dòng riêng kèm phiên bản văn bản.
- **FR-002**: Không ô nào MUST được chọn sẵn.
- **FR-003**: Máy chủ MUST chặn tải video khi chưa có đồng ý bằng 403 `CONSENT_REQUIRED`, trên cả web, khóa API và LDTP.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tra được trong 1 phút một tài khoản đã đồng ý phiên bản nào, lúc nào.

## Assumptions

- Ngoài phạm vi: không đánh dấu sẵn ô nào.
- Ngoài phạm vi: không gộp hai điều vào một ô.
- Ngoài phạm vi: không xóa bằng chứng khi người dùng rút lại: ghi thêm một dòng mới.
- Cần xong trước: #85 (Thêm trang Điều khoản sử dụng và Quyền riêng tư).
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
