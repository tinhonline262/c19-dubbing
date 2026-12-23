# dispatch-api

Hợp đồng gRPC giữa máy điều phối và máy xử lý: tệp `dispatch.proto` và mã Java sinh ra từ nó.
gRPC chỉ chở lệnh; tệp đi qua LDTP.

**Trạng thái:** chưa có `.proto`; bắt đầu ở P2 (PR 2.2).

## Trách nhiệm (theo thiết kế)

| RPC | Việc |
| --- | --- |
| `Register` | máy xử lý khai khả năng |
| `LeaseTask` | xin một việc |
| `Heartbeat` | gia hạn việc đang mượn |
| `CompleteTask`, `FailTask` | trả kết quả hoặc báo lỗi |

Nội dung đầy đủ của `.proto` ở [design.md](../docs/design.md#grpc-phân-việc).

## Ràng buộc

- Chỉ thêm trường mới; không đổi nghĩa và không dùng lại số trường đã bỏ.
- Nâng máy điều phối trước, máy xử lý sau.
- Không kéo Spring theo, vì `worker` dùng module này.
- Sửa `*.proto` cần owner duyệt.

## Chạy thử

```bash
mvn -pl dispatch-api test
```
