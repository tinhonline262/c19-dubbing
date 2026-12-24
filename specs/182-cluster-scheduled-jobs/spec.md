# Feature Specification: Chạy việc theo lịch ở đúng một máy, danh sách máy xử lý dùng chung

**Feature Branch**: `182-cluster-scheduled-jobs`

**Issue**: [#182](https://github.com/tinhonline262/c19-dubbing/issues/182)

**Created**: 2026-12-24

**Status**: Draft, chờ owner duyệt

**Input**: Issue #182. Hệ thống có nhiều việc chạy theo đồng hồ: dọn video quá hạn, hỏi lại đơn mua, cho credit hết hạn, gửi thư. Chạy hai máy điều phối thì mỗi việc sẽ chạy hai lần, và người dùng nhận hai thư. Danh sách máy xử lý cũng đang nằm trong bộ nhớ của máy mà nó nối vào, nên máy kia tưởng là không có máy xử lý nào.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chạy việc theo lịch ở đúng một máy, danh sách máy xử lý dùng chung (Priority: P1)

Là người dùng, tôi chỉ nhận một thư dù phía sau có mấy máy.

**Why this priority**: Thiếu nó thì bật máy điều phối thứ hai là sinh lỗi ngay.

**Independent Test**: Hai tiến trình cùng một database, đồng hồ giả tới cùng một giờ chạy.

**Acceptance Scenarios**:

1. **Given** hai máy cùng tới giờ hỏi lại đơn, **When** chạy, **Then** mỗi đơn được hỏi đúng một lần.
2. **Given** 100 thư đang chờ, hai máy cùng gửi, **When** chạy, **Then** 100 người nhận mỗi người một thư.
3. **Given** máy xử lý nối vào máy 1, **When** gọi `GET /status` ở máy 2, **Then** 200, vì vẫn thấy máy xử lý đó.
4. **Given** hai máy tới giờ lệch nhau 5 giây, **When** chạy, **Then** chỉ máy tới trước chạy lượt đó.
5. **Given** máy đang chạy một lượt bị tắt, **When** tới lượt sau, **Then** máy kia chạy được.

### Edge Cases

- Một lượt chạy lâu hơn chu kỳ: lượt sau bị bỏ, không chồng lên nhau.
- Máy xử lý mất kết nối: biến khỏi danh sách theo cùng một luật ở cả hai máy.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Mỗi lượt của một việc theo lịch MUST chạy ở nhiều nhất một máy.
- **FR-002**: Máy chết giữa chừng MUST NOT chặn các lượt sau.
- **FR-003**: `GET /status` ở mọi máy điều phối MUST cho cùng một câu trả lời.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chạy hai máy trong 1 giờ với đồng hồ giả: không việc nào chạy trùng.

## Assumptions

- Ngoài phạm vi: không thêm thư viện lập lịch: một câu lệnh của PostgreSQL là đủ.
- Ngoài phạm vi: không chuyển hàng đợi việc của job: đã làm ở #180.
- Cần xong trước: #109 (Chuyển database sang PostgreSQL, khôi phục được tới từng phút).
- Cần xong trước: #167 (Gửi email khi video xong, hỏng hoặc sắp bị xóa).
- Cần xong trước: #92 (Cho biết hệ thống còn nhận việc được hay không).
- Cần xong trước: #95 (Cho quản trị viên xem job, máy xử lý và sức khỏe hệ thống).
- Cần xong trước: #111 (Cho credit của gói hết hạn cuối kỳ, giữ nguyên credit mua lẻ).
- Cần xong trước: #171 (Cho người dùng tải toàn bộ dữ liệu của mình).
- Cần xong trước: #181 (Gửi tiếp được video dở dù nối vào máy điều phối khác).
