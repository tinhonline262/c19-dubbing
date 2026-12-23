# coordinator

Máy điều phối: ứng dụng Spring Boot giữ toàn bộ trạng thái. Chỉ một máy trong hệ thống.

**Trạng thái:** chỉ có `/actuator/health` ở cổng 8080.

## Trách nhiệm (theo thiết kế)

- REST, SSE, HLS và trang web.
- Máy chủ LDTP (Netty): nhận, nối lại và trả tệp.
- Lập lịch gRPC: cho mượn việc, thu hồi việc quá hạn.
- Cắt và ghép video bằng FFmpeg, gọi LLM để dịch.
- Lưu trạng thái trong H2; là nơi duy nhất truy cập kho tệp.

## Phụ thuộc và ràng buộc

- Dùng `core`, `protocol`, `dispatch-api`, [`logging`](../logging/README.md).
- Giới hạn và thời hạn đọc từ `src/main/resources/application.yml`; khóa đọc từ biến môi trường.
- Dịch vụ AI lỗi thì tải lên, chia đoạn và tải bản gốc vẫn chạy.

## Chạy

```bash
mvn -pl coordinator -am package -DskipTests
java -jar coordinator/target/coordinator.jar
curl http://localhost:8080/actuator/health
```

Ảnh Docker: [`deploy/coordinator.Dockerfile`](../deploy/coordinator.Dockerfile), có sẵn FFmpeg.

## Đọc thêm

- [Cấu hình mặc định](../docs/design.md#cấu-hình-mặc-định)
- [Vận hành sau Nginx](../docs/operations.md)
