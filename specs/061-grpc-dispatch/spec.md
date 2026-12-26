# Feature Specification: Cho máy xử lý xin việc và báo kết quả qua gRPC

**Feature Branch**: `061-grpc-dispatch`

**Issue**: [#61](https://github.com/tinhonline262/c19-dubbing/issues/61)

**Created**: 2026-12-23

**Status**: Draft, chờ owner duyệt

**Input**: Issue #61. Hàng đợi việc đang nằm trong máy điều phối. Issue này mở nó ra mạng: máy xử lý đăng ký, xin việc, gia hạn trong lúc làm và báo kết quả. Máy xử lý luôn là bên gọi tới, nên thêm máy không phải sửa cấu hình máy điều phối.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cho máy xử lý xin việc và báo kết quả qua gRPC (Priority: P1)

Là người vận hành, tôi bật thêm một máy xử lý và nó tự nhận việc.

**Why this priority**: Đây là kênh phân việc của đề tài.

**Independent Test**: Chạy máy điều phối và hai máy xử lý trong cùng ca thử với việc giả.

**Acceptance Scenarios**:

1. **Given** hai máy xử lý, 20 việc giả, **When** chạy, **Then** mọi việc xong, mỗi máy làm ít nhất một việc.
2. **Given** máy xử lý bị dừng khi đang làm, **When** quá hạn mượn, **Then** việc được máy kia làm lại.
3. **Given** token sai, **When** đăng ký, **Then** bị từ chối.
4. **Given** máy xử lý đang chờ, vừa có việc mới, **When** đo, **Then** nhận việc trong 100 ms.
5. **Given** `parallel-tasks` là 4, có 4 việc, **When** chạy, **Then** cả 4 việc chạy cùng lúc trên một máy.

### Edge Cases

- Máy điều phối khởi động lại: máy xử lý tự nối lại.
- `still_owner` là false: máy xử lý bỏ việc đang làm.
- Việc ném lỗi bất ngờ: máy xử lý báo lỗi và làm việc kế tiếp.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Máy xử lý MUST có token hợp lệ mới được nhận việc.
- **FR-002**: Máy xử lý MUST gia hạn trong lúc làm việc dài.
- **FR-003**: Máy đang chờ MUST nhận việc mới ngay, không đợi hết 20 giây: mỗi job qua ít nhất năm bước nên chờ ở bước nào cũng cộng dồn.
- **FR-004**: Máy xử lý MUST NOT tự tắt khi mất kết nối.
- **FR-005**: Token MUST NOT xuất hiện trong log.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tắt một trong hai máy: việc được giao lại trong 40 giây.
- **SC-002**: Máy điều phối khởi động lại: máy xử lý nối lại trong 30 giây.

## Assumptions

- Ngoài phạm vi: không truyền tệp qua gRPC: tệp đi bằng LDTP.
- Ngoài phạm vi: không gắn FFmpeg hay mô hình AI.
- Ngoài phạm vi: không bật TLS ở Phase 1.
- Cần xong trước: #55 (Sinh mã gRPC cho kênh phân việc).
- Cần xong trước: #32 (Giao lại việc khi máy xử lý mất liên lạc).
