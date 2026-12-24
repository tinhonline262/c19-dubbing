# worker

Máy xử lý: tiến trình Java xin việc, tách và ghép video, chép lời tiếng Việt và đọc tiếng Anh. Không lưu trạng
thái, nên tắt một máy không làm mất việc.

**Trạng thái:** chỉ ghi một dòng log rồi chờ, để Compose không khởi động lại liên tục.

## Trách nhiệm (theo thiết kế)

- Đăng ký khả năng và xin việc qua gRPC; gia hạn trong khi làm.
- Tải tệp của việc đang mượn và nộp kết quả qua LDTP.
- Kiểm, tách và ghép video bằng FFmpeg; hình H.264 được chép nguyên.
- VAD, chép lời và đọc bằng sherpa-onnx. Mô hình nạp một lần lúc khởi động, dùng lại cho mọi việc.

## Phụ thuộc và ràng buộc

- Dùng `core`, `protocol`, `dispatch-api`, [`logging`](../logging/README.md). Không dùng Spring.
- Không truy cập kho tệp và không giữ khóa S3 hay khóa LLM.
- Mô hình AI gắn từ ngoài vào container, không nằm trong ảnh.
- Video và lời trong video là dữ liệu không tin cậy. Gọi FFmpeg bằng `ProcessBuilder`, không qua shell.

## Chạy

```bash
mvn -pl worker -am package -DskipTests
java -jar worker/target/worker.jar      # dừng bằng Ctrl+C
```

Ảnh Docker: [`deploy/worker.Dockerfile`](../deploy/worker.Dockerfile).

## Đọc thêm

- [Chuỗi AI và khớp thời gian](../docs/design.md#chuỗi-ai-và-khớp-thời-gian)
- [Chạy trên 4 laptop](../docs/docker.md)
