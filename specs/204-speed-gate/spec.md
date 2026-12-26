# Feature Specification: Đo tốc độ trên production và chặn mở bán khi chưa đạt

**Feature Branch**: `204-speed-gate`

**Issue**: [#204](https://github.com/tinhonline262/c19-dubbing/issues/204)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #204. Mọi con số tốc độ tới giờ là đo từng khâu rồi mô phỏng. Trước khi thu tiền phải có số đo thật cả chuỗi, trên đúng server, đúng mô hình sẽ bán và khóa Gemini thật, vì mỗi thứ đó đều đổi được kết quả.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Đo tốc độ trên production và chặn mở bán khi chưa đạt (Priority: P1)

Là owner, tôi quảng cáo đúng thời gian mà khách sẽ thấy.

**Why this priority**: Chậm là lý do người dùng bỏ đi trước cả khi xem kết quả, và chỉ đo thật mới biết.

**Independent Test**: Tính lại p95 bằng tay từ CSV cho một loại.

**Acceptance Scenarios**:

1. **Given** đủ 10 lượt mỗi loại, **When** tính p95, **Then** có bảng đạt hay chưa đạt cho từng mức.
2. **Given** một mức chưa đạt, **When** đọc thời gian từng khâu, **Then** biết khâu nào chậm và có issue sửa.
3. **Given** mọi mức đã đạt, **When** xem #112, **Then** điều kiện tốc độ được đánh dấu xong.

### Edge Cases

- Một lượt chậm bất thường vì Gemini: giữ trong số liệu, ghi rõ.
- Staging đang chạy trên cùng server: tắt trước khi đo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Phép đo MUST dùng đúng server, mô hình và cấu hình sẽ bán.
- **FR-002**: Mỗi dòng số liệu MUST có mã commit, cấu hình máy và tên mô hình.
- **FR-003**: Cookie của owner MUST NOT vào CSV, log hay lịch sử lệnh.
- **FR-004**: Chưa đạt mọi mức thì MUST NOT bật thu tiền.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Cả năm mức đều đạt, có CSV làm bằng chứng.
- **SC-002**: Thời gian ghi trên trang bảng giá và hỏi đáp trùng với số đo.

## Assumptions

- Ngoài phạm vi: không chạy khi có người dùng thật đang chờ.
- Ngoài phạm vi: không nới mức chỉ để qua cổng: muốn đổi thì owner ghi lý do trong issue.
- Ngoài phạm vi: không thuê server lớn hơn trước khi biết khâu nào chậm.
- Cần xong trước: #202 (Tách tiếng ngay trong trình duyệt và gửi trước).
- Cần xong trước: #203 (Tạo thêm bản H.264 cho thiết bị không phát được HEVC).
- Cần xong trước: #106 (Thay mô hình chép lời bằng bản được phép dùng thương mại).
- Cần xong trước: #164 (Chuyển kho tệp sang S3 trên cloud, quay lui được).
- Cần xong trước: #141 (Phát được phần đã lồng xong khi job còn đang chạy).
- Cần xong trước: #119 (Ghi lại mỗi khâu của job mất bao lâu và máy nào làm).
- Cần xong trước: #21 (Bật tự động đưa bản mới lên staging).
- Cần xong trước: #118 (Viết ngắn lại câu dịch quá dài để lời khớp hình hơn).
- Cần xong trước: #121 (Chạy thí nghiệm bằng một lệnh và xuất CSV lặp lại được).
