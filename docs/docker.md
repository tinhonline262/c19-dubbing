# Docker và kho tệp cho 4 laptop

Laptop 1 chạy hai container: máy điều phối và SeaweedFS. Laptop 2, 3, 4 mỗi máy chạy một hay nhiều container xử lý. Không cần Swarm hay Kubernetes, vì máy xử lý chỉ gọi ra ngoài tới laptop 1.

Hai tệp Compose đã qua `docker compose config`, tức đúng cú pháp; chưa build ảnh và chưa chạy thử trên 4 máy.

## Vì sao nên dùng Docker ở đề tài này

- **Đo công bằng:** `cpus: 1` giới hạn mỗi container đúng một nhân, nên so 1, 2, 3 container không bị lệch vì laptop nhiều nhân hay ít nhân.
- **Đường cong dài hơn:** mỗi laptop chạy 2–3 container thì TN1 đo được tới 6–9 tiến trình, không dừng ở 3.
- **Chấm bài dễ:** giảng viên chạy một lệnh, không phải cài Java, FFmpeg hay mô hình.
- **Demo chịu lỗi gọn:** `docker kill` một container giữa chừng rồi xem việc được giao lại.

## Laptop 1: `compose.coordinator.yml`

```yaml
services:
  store:
    image: chrislusf/seaweedfs:${SEAWEEDFS_TAG}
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
    ports: ["8443:8443", "9000:9000", "9090:9090"]
    depends_on: [store]
    restart: unless-stopped
volumes: {store: {}, data: {}}
```

Khi chụp Wireshark, thêm tệp `compose.lab.yml` để mở cổng 9001 không TLS:

```yaml
services:
  coordinator:
    environment: {SPRING_PROFILES_ACTIVE: lab}
    ports: ["9001:9001"]
```

## Laptop 2, 3, 4: `compose.worker.yml`

```yaml
services:
  worker:
    build: {context: ., dockerfile: deploy/worker.Dockerfile}
    env_file: .env.worker               # WORKER_TOKEN, địa chỉ laptop 1
    volumes: ["./models:/app/models:ro", "./certs:/app/certs:ro"]
    cpus: 1
    mem_limit: 2g
    restart: unless-stopped
```

```bash
docker compose -f compose.coordinator.yml up -d --build            # laptop 1
docker compose -f compose.worker.yml up -d --build --scale worker=2 # laptop 2, 3, 4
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

Tệp của máy điều phối giống vậy, đổi tên module và thêm `RUN apt-get update && apt-get install -y ffmpeg`.

## Những chỗ dễ vướng

- **Chữ Việt thành dấu hỏi:** khi đo thử, Java in lời tiếng Việt thành `?` vì container không đặt ngôn ngữ. Hai dòng `LANG` và `stdout.encoding` ở trên để tránh lỗi này.
- **Không dùng ảnh Alpine:** thư viện gốc của sherpa-onnx cần glibc, Alpine dùng musl.
- **Mô hình để ngoài ảnh:** tải một lần vào `models/` rồi gắn chỉ đọc. Đưa vào ảnh thì mỗi lần build lại rất nặng.
- **Windows:** Docker Desktop chạy trong máy ảo WSL 2, phải cấp đủ RAM: 2 GB cho mỗi container xử lý. Mở cổng 8443, 9000, 9090 trên tường lửa laptop 1.
- **Địa chỉ client:** Docker Desktop có thể khiến máy chủ thấy mọi client cùng một IP. Nhật ký nên ghi tên theo token.
- **Phiên bản ảnh:** ghim `SEAWEEDFS_TAG` vào một phiên bản có thật trên Docker Hub, không dùng `latest`.
- **Biến môi trường:** `.env` và `.env.worker` nằm trong `.gitignore`; chỉ commit `.env.example`.

## Tổ chức kho tệp

```text
c19/
├── raw/{jobId}/source.mp4
├── seg/{jobId}/{0001}.wav
├── tts/{jobId}/{0001}.wav
├── out/{jobId}/dubbed.mp4, audio.{voiceId}.m4a, subs.{lang}.vtt
└── cache/tts/{sha256(mã giọng + tốc độ + câu đích)}.wav
```

1. LDTP ghi tệp đang tải vào đĩa của máy điều phối, để còn tiếp tục khi đứt mạng.
2. Khi SHA-256 khớp, máy điều phối mới đẩy tệp sang kho S3 rồi xóa bản tạm.
3. Máy xử lý vẫn lấy và trả WAV qua LDTP, không giữ khóa S3.
4. Đặt vòng đời xóa `raw/`, `seg/`, `tts/` sau 7 ngày.

**Không cho client tải thẳng lên kho bằng presigned URL.** Cách đó tiện hơn, nhưng làm kênh TCP tự thiết kế mất vai trò, trong khi đề bài bắt buộc phải có kênh này.
