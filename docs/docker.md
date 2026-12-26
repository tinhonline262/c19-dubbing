# Docker và kho tệp cho 4 laptop

Laptop 1 chạy hai container: máy điều phối và SeaweedFS. Laptop 2, 3, 4 mỗi máy chạy một hay nhiều container xử lý. Không cần Swarm hay Kubernetes, vì máy xử lý chỉ gọi ra ngoài tới laptop 1.

Đây là bản nháp: hai tệp Compose mới qua `docker compose config`, chưa chạy trên 4 máy và chưa có trong repo. Bản chạy thật làm ở [#122](https://github.com/tinhonline262/c19-dubbing/issues/122), TLS và chứng chỉ ở [#116](https://github.com/tinhonline262/c19-dubbing/issues/116). Chạy cả hệ thống trên một máy: [#48](https://github.com/tinhonline262/c19-dubbing/issues/48).

## Vì sao nên dùng Docker ở đề tài này

- **Đo công bằng:** `cpus: 1` giới hạn mỗi container đúng một nhân, nên so 1, 2, 3 container không bị lệch vì laptop nhiều nhân hay ít nhân.
- **Tăng sức làm dễ:** trong phòng đo thì thêm container bằng `--scale`, mỗi container một việc cùng lúc. Trên production thì một container chạy nhiều việc cùng lúc (`C19_WORKER_PARALLEL_TASKS`), vì chúng dùng chung một bản mô hình nên tốn ít bộ nhớ hơn. Riêng khi đo TN1 thì mỗi laptop chạy đúng một container.
- **Chấm bài dễ:** giảng viên chạy một lệnh, không phải cài Java, FFmpeg hay mô hình.
- **Demo chịu lỗi gọn:** `docker kill` một container giữa chừng rồi xem việc được giao lại.

## Laptop 1: `compose.coordinator.yml`

```yaml
services:
  store:
    image: chrislusf/seaweedfs:4.59
    environment:
      AWS_ACCESS_KEY_ID: ${S3_ACCESS_KEY}
      AWS_SECRET_ACCESS_KEY: ${S3_SECRET_KEY}
      S3_BUCKET: c19
    volumes: ["store:/data"]
    ports: ["127.0.0.1:8333:8333"]     # chỉ mở trên laptop 1
    restart: unless-stopped
  coordinator:
    build: {context: ., dockerfile: deploy/coordinator.Dockerfile}
    env_file: .env
    environment:
      C19_STORE_TYPE: s3
      C19_STORE_ENDPOINT: http://store:8333
    volumes: ["data:/app/data", "./certs:/app/certs:ro"]
    ports: ["8080:8080", "9000:9000", "9090:9090"]
    depends_on: [store]
    restart: unless-stopped
volumes: {store: {}, data: {}}
```

Khi chụp Wireshark, thêm tệp `compose.lab.yml` để mở cổng 9001 không TLS:

```yaml
services:
  coordinator:
    environment: {SPRING_PROFILES_ACTIVE: "dev,lab"}   # Google không nhận IP nội bộ nên phòng đo đăng nhập giả
    ports: ["9001:9001"]
```

## Laptop 2, 3, 4: `compose.worker.yml`

```yaml
services:
  worker:
    build: {context: ., dockerfile: deploy/worker.Dockerfile}
    env_file: .env.worker               # C19_WORKER_TOKEN, địa chỉ laptop 1, WORKER_NAME
    volumes: ["./models:/app/models:ro", "./certs:/app/certs:ro"]
    cpus: 1
    mem_limit: 2g
    restart: unless-stopped
```

```bash
docker compose -f compose.coordinator.yml up -d --build            # laptop 1
docker compose -f compose.worker.yml up -d --build                  # laptop 2, 3, 4
```

## Dockerfile

```dockerfile
# deploy/worker.Dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY . .
RUN mvn -q -pl worker -am package -DskipTests

FROM eclipse-temurin:21-jre
ENV LANG=C.UTF-8
ENV JAVA_TOOL_OPTIONS="-Xmx512m -Dstdout.encoding=UTF-8"
WORKDIR /app
COPY --from=build /src/worker/target/worker.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Bản đang dùng nằm ở [`deploy/`](../deploy/README.md). Ảnh máy xử lý cần thêm FFmpeg khi việc tách và ghép chuyển sang đó ([#65](https://github.com/tinhonline262/c19-dubbing/issues/65)); hiện FFmpeg còn nằm trong ảnh máy điều phối.

## Những chỗ dễ vướng

- **Chữ Việt thành dấu hỏi:** khi đo thử, Java in lời tiếng Việt thành `?` vì container không đặt ngôn ngữ. Hai dòng `LANG` và `stdout.encoding` ở trên để tránh lỗi này.
- **Không dùng ảnh Alpine:** thư viện gốc của sherpa-onnx cần glibc, Alpine dùng musl.
- **Nối dây mạng khi đo:** một video 5 phút đi qua mạng ba lần, khoảng 282 MB. Trên Wi-Fi 40 Mbps mất gần một phút.
- **Mô hình để ngoài ảnh:** tải một lần vào `models/` rồi gắn chỉ đọc. Đưa vào ảnh thì mỗi lần build lại rất nặng.
- **Windows:** Docker Desktop chạy trong máy ảo WSL 2, phải cấp đủ RAM: 2 GB cho mỗi container xử lý. Mở cổng 8080, 9000, 9090 trên tường lửa laptop 1.
- **Địa chỉ client:** Docker Desktop có thể khiến máy chủ thấy mọi client cùng một IP. Nhật ký nên ghi tên theo token.
- **Phiên bản ảnh:** ghim phiên bản cụ thể, không dùng `latest`.
- **Biến môi trường:** `.env` và `.env.worker` nằm trong `.gitignore`; chỉ commit `.env.example`.

## Tổ chức kho tệp

```text
c19/
├── raw/{jobId}/source.mp4
├── seg/{jobId}/{0001}.wav
├── tts/{jobId}/{0001}.wav
├── out/{jobId}/dubbed.mp4, subs.vi.srt, subs.en.srt
└── cache/{ownerId}/tts/{sha256(mã giọng + tốc độ + phiên bản mô hình + câu đích)}.wav   # có thiết kế, chưa làm
```

1. Tệp đang tải lên nằm trên đĩa của máy điều phối, để còn tiếp tục khi đứt mạng.
2. Đủ byte thì máy điều phối đẩy tệp sang kho rồi xóa bản tạm.
3. Máy xử lý lấy và trả tệp qua LDTP, không giữ khóa S3.
4. Job quá 7 ngày thì máy điều phối xóa mọi tệp của nó, cùng đường với lúc người dùng tự xóa ([#69](https://github.com/tinhonline262/c19-dubbing/issues/69)).

**Không cho client tải thẳng lên kho bằng presigned URL.** Kho tệp không mở ra ngoài, và máy điều phối cần biết từng phần đã tới đâu để cho gửi tiếp. Máy xử lý cũng không dùng cách đó: LDTP là kênh tệp mà đề bài yêu cầu tự thiết kế.
