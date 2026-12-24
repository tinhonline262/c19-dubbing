# coordinator

Máy điều phối: ứng dụng Spring Boot giữ toàn bộ trạng thái. Chỉ một máy trong hệ thống cho tới Phase 6.

**Trạng thái:** chỉ có `/actuator/health` ở cổng 8080.

## Trách nhiệm (theo thiết kế)

- REST và SSE; nhận video tải lên theo từng phần 8 MB.
- Đăng nhập Google, phiên trong cookie, quyền.
- Máy chủ LDTP (Netty): chở tệp với máy xử lý.
- Lập lịch gRPC: cho mượn việc, thu hồi việc quá hạn.
- Gọi LLM để dịch, nhận bản dịch dần và giao từng đoạn đi đọc ngay.
- Lưu trạng thái trong H2; là nơi duy nhất truy cập kho tệp.

## Phụ thuộc và ràng buộc

- Dùng `core`, `protocol`, `dispatch-api`, [`logging`](../logging/README.md).
- Giới hạn và thời hạn đọc từ `src/main/resources/application.yml`; khóa đọc từ biến môi trường.
- Dịch vụ AI lỗi thì tải lên, chia đoạn và tải bản gốc vẫn chạy.

Trang web là bản tĩnh do Nginx phục vụ, không nằm ở đây. FFmpeg chạy ở [`worker`](../worker/README.md).

## Chạy

```bash
mvn -pl coordinator -am package -DskipTests
java -jar coordinator/target/coordinator.jar
curl http://localhost:8080/actuator/health
```

Ảnh Docker: [`deploy/coordinator.Dockerfile`](../deploy/coordinator.Dockerfile).

## Đọc thêm

- [Cấu hình mặc định](../docs/design.md#cấu-hình-mặc-định)
- [Vận hành sau Nginx](../docs/operations.md)
