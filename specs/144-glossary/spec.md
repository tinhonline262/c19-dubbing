# Feature Specification: Cho mỗi người một bảng thuật ngữ riêng khi dịch

**Feature Branch**: `144-glossary`

**Issue**: [#144](https://github.com/tinhonline262/c19-dubbing/issues/144)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #144. Mô hình chép lời chỉ nhận đúng khoảng 29% từ tiếng Anh nằm trong câu tiếng Việt, và bản được phép thương mại sẽ thay vào ở #106 chỉ khoảng 14%, theo bài đo của VietNote ASR. Người dạy cùng một môn dùng lại đúng các thuật ngữ đó ở mọi bài, nên khai một lần sẽ đỡ sửa tay nhiều lần.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho mỗi người một bảng thuật ngữ riêng khi dịch (Priority: P1)

Là giảng viên mạng máy tính, tôi khai hai mươi thuật ngữ một lần rồi thôi phải sửa.

**Why this priority**: Thuật ngữ sai là lỗi người học nhìn thấy ngay.

**Independent Test**: LLM giả kiểm phần gửi đi chỉ có các mục xuất hiện trong bài.

**Acceptance Scenarios**:

1. **Given** đã khai "ti xi pi" là TCP, **When** dịch bài có cụm đó, **Then** bản Anh và phụ đề Việt đều ghi TCP.
2. **Given** bảng có 200 mục, bài chỉ dùng 5, **When** dịch, **Then** chỉ 5 mục được gửi đi.
3. **Given** dán 30 dòng từ Excel, **When** lưu, **Then** đủ 30 mục, dòng thiếu cột được nêu rõ.

### Edge Cases

- Hai mục cùng một cách nghe: mục sau thay mục trước, có báo.
- Mục chứa câu lệnh cho LLM: vẫn chỉ là dữ liệu.
- Xóa tài khoản: bảng bị xóa theo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Bảng thuật ngữ MUST chỉ áp cho chủ của nó.
- **FR-002**: Mục trong bảng MUST được gửi như dữ liệu, không ghép vào lời chỉ dẫn.
- **FR-003**: Số mục và độ dài mỗi mục MUST có trần trong cấu hình.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Trên bài mẫu có 10 thuật ngữ đã khai: cả 10 đúng trong bản Anh.
- **SC-002**: Số token thêm cho mỗi bài không quá 10%.

## Assumptions

- Ngoài phạm vi: không dùng chung bảng giữa các tài khoản.
- Ngoài phạm vi: không dịch lại các video đã xong.
- Ngoài phạm vi: không đổi mô hình chép lời.
- Cần xong trước: #53 (Dịch các câu bằng Gemini và từ chối phản hồi sai).
- Cần xong trước: #88 (Lưu tài khoản, lời mời và phiên đăng nhập trong database).
- Cần xong trước: #38 (Cho dashboard dùng dữ liệu thật và màn hình đăng nhập).
- Cần xong trước: #97 (Cho người dùng đăng xuất mọi thiết bị và tự xóa tài khoản).
