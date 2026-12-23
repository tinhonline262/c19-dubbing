# Lệnh Spec Kit cho từng tính năng

Dán từng khối vào omp. Tạo nhánh trước khi chạy `/speckit.specify`.

## Hiến pháp dự án, chạy một lần

```text
/speckit.constitution Nguyên tắc dự án C19:
1. Giao thức LDTP/1 và tệp .proto là hợp đồng. Đổi hợp đồng phải sửa spec và ca thử trước, sửa mã sau.
2. Module protocol không phụ thuộc Spring.
3. Viết ca thử trước cho tách khung, hết hạn mượn việc và tính chỗ trống của câu.
4. Mọi giới hạn và thời hạn nằm trong tệp cấu hình, không viết cứng.
5. Không commit khóa bí mật. Khóa đọc từ biến môi trường.
6. Lời trong video và phản hồi của LLM là dữ liệu không tin cậy, phải kiểm tra trước khi dùng.
7. Dịch vụ AI lỗi thì tải lên, chia đoạn và tải bản gốc vẫn chạy.
8. Mọi thí nghiệm xuất CSV kèm mã commit và cấu hình máy.
9. Java 21, Maven nhiều module. Thêm thư viện mới phải ghi lý do trong plan.
10. Tệp lưu qua interface ArtifactStore, có bản local và bản s3. Client và máy xử lý không truy cập kho trực tiếp.
11. Chạy được bằng Docker Compose; mô hình AI gắn từ ngoài, không nằm trong ảnh.
12. Theo docs/architecture.md. Module core không khai báo thư viện nào; thứ bên ngoài đi qua interface trong core/port.
13. Không so sánh mã ngôn ngữ hay tên động cơ trong mã. Ngôn ngữ và giọng khai báo trong languages.yml.
14. Chỉ tạo interface khi che thứ bên ngoài hoặc đã có hai bản cài đặt. Mỗi port có một bộ ca thử hợp đồng chung.
15. Hợp đồng chỉ thêm, không đổi nghĩa trường cũ. Thay đổi cơ sở dữ liệu phải chạy được với bản mã liền trước.
```

## Khung mã (PR 0.2), làm trước 001

Không dùng Spec Kit; dán thẳng vào omp trên nhánh `chore/khung-ma`.

```text
Đọc AGENTS.md, docs/architecture.md và deploy/. Dựng khung Maven Java 21 gồm core, protocol, dispatch-api, coordinator, worker, client-cli, loadtest. core không khai báo thư viện nào ngoài thư viện thử nghiệm (scope test). coordinator là Spring Boot, cổng 8080, có /actuator/health; tên jar đúng như deploy/*.Dockerfile. Mỗi module một ca thử. Chưa viết tính năng nào. mvn verify phải đạt.
```

## 001: Kênh tệp TCP

```text
/speckit.specify Sinh viên tải video bài giảng tới 500 MB lên máy điều phối và tải kết quả về bằng ứng dụng dòng lệnh. Đứt mạng giữa chừng thì nối lại và tiếp tục, gửi lại không quá 2 MiB. Tệp hai đầu phải trùng SHA-256. 50 người tải cùng lúc không lỗi giao thức. Người chưa đăng nhập bị từ chối. Không gồm: phân việc, AI, trang web.
```

```text
/speckit.plan Dùng Netty cho máy chủ, Java thuần cho module protocol. Theo đúng bảng khung, thông điệp, mã lỗi và thời hạn của LDTP/1 trong docs/design.md. Cổng 9000 có TLS; cổng 9001 không TLS chỉ bật bằng cấu hình lab. Có module loadtest tạo 1, 10, 50 client và xuất CSV.
```

## 002: Phân việc và chép lời

```text
/speckit.specify Sau khi video tải xong, hệ thống tách tiếng, cắt đoạn khoảng 30 giây tại chỗ im lặng và cho nhiều máy xử lý chép lời tiếng Việt song song. Máy rảnh tự xin việc. Tắt một máy giữa chừng thì việc của nó được giao lại trong 40 giây và không mất đoạn nào. Kết quả trả muộn từ lần giao cũ bị từ chối. Người dùng xem được tiến độ và tải phụ đề tiếng Việt.
```

```text
/speckit.plan Dùng grpc-java với tệp dispatch.proto trong docs/design.md, Spring Boot và H2 chế độ tệp cho máy điều phối, sherpa-onnx cho VAD và chép lời. Mượn việc 30 giây, gia hạn 10 giây, quét hết hạn 5 giây, tối đa 3 lần. Máy xử lý tải WAV qua LDTP, không gửi tệp qua gRPC. Tiến độ qua SSE. Mô hình chép lời sherpa-onnx-zipformer-vi-30M-int8-2026-02-09, 1 luồng mỗi tiến trình. Đóng gói theo docs/docker.md: một Compose cho máy điều phối kèm SeaweedFS, một Compose cho máy xử lý với cpus 1.
```

## 003: Dịch, đọc và ghép

```text
/speckit.specify Từ lời tiếng Việt có mốc thời gian, hệ thống tạo video có giọng tiếng Anh tổng hợp sẵn và phụ đề tiếng Anh. Điểm bắt đầu mỗi câu lệch so với gốc không quá 800 ms ở mức p95. Ghi độ lệch của mọi câu ra CSV. Khi dịch vụ dịch lỗi, người dùng vẫn tải được video gốc và phụ đề tiếng Việt, và có nút dịch lại.
```

```text
/speckit.plan Interface Translator và SpeechSynthesizer; một bản gọi LLM qua HTTPS, một bản giả lập cho ca thử. Phản hồi LLM là JSON, kiểm tra số câu, mã câu và độ dài. Công thức chỗ trống, tốc độ và độ lệch theo docs/design.md. FFmpeg gọi bằng ProcessBuilder, không qua shell. Hai hồ sơ giọng: piper và kokoro, chọn trong cấu hình. Cache từng câu đã đọc theo mã băm của giọng, tốc độ và nội dung.
```

## 004: Bảo mật và trang web

```text
/speckit.specify Người dùng đăng nhập, xem danh sách job của mình, theo dõi tiến độ trong 1 giây, xem thử và tải kết quả trên trình duyệt. Không ai xem được job của người khác. Máy xử lý chỉ tải được tệp của việc đang giữ. Bốn ca prompt injection PI-1 đến PI-4 phải đạt.
```

```text
/speckit.plan TLS cho REST, LDTP và gRPC bằng chứng chỉ CA lab. JWT hết hạn sau 1 giờ, mật khẩu băm BCrypt. Trang web tĩnh do Spring Boot phục vụ, dùng EventSource cho tiến độ. Quá tải trả 429 kèm Retry-After.
```

## 005: Tiện ích Chrome, chỉ làm khi còn thời gian

```text
/speckit.specify Làm web demo và tiện ích Chrome giai đoạn 1 theo docs/extension.md. Web demo liệt kê bài giảng và phát video gốc, thẻ video mang data-c19-lecture. Tiện ích phát tiếng Anh khớp hình khi người xem dừng, tua, đổi tốc độ; bài đang xử lý thì nghe phần đã xong; bài chưa xử lý thì có nút gửi xử lý; máy chủ lỗi thì giữ tiếng gốc. Tiêu chí: lệch p95 dưới 200 ms trên video 30 phút, tua 20 lần không có tiếng đè. YouTube và Udemy không thuộc phạm vi này.
```

```text
/speckit.plan Manifest V3 bằng TypeScript: content script, service worker, offscreen document với hls.js đóng gói sẵn và thẻ audio. Web demo là tệp tĩnh do Spring Boot phục vụ qua HTTPS. Máy chủ xuất thêm HLS chỉ âm thanh, mỗi đoạn dài đúng bằng đoạn gốc. Viết kiểm thử cho quy tắc chỉnh lệch và epoch.
```


## 006: Xem trong khi xử lý và bộ nhớ đệm

```text
/speckit.specify Thêm phát HLS kiểu Event và bộ nhớ đệm theo nội dung cho C19. (1) Mỗi đoạn xong TTS thì ghép thành phân đoạn fMP4 và nối vào index.m3u8 theo đúng thứ tự đoạn; thêm trạng thái PLAYABLE, endpoint GET /api/v1/jobs/{id}/hls/index.m3u8 và sự kiện SSE segment_ready; khi xong thì thêm EXT-X-ENDLIST. Đoạn đầu dài hls.first-segment-s giây. (2) Bộ nhớ đệm bốn tầng (kết quả cuối, âm thanh TTS, bản dịch, chép lời), khóa là SHA-256 của nội dung cộng phiên bản mô hình và prompt; lưu ở tiền tố cache/ qua ArtifactStore; dọn theo LRU khi vượt cache.max-gb; hai job cùng khóa chỉ chạy một. (3) Giao thức LDTP trả lời đã có sau HELLO khi SHA-256 trùng và bỏ qua truyền tệp. (4) Không ghi bản dịch tạm của job DEGRADED vào bộ nhớ đệm. Tiêu chí: đoạn đầu phát được trong 10 giây với Piper trên một máy; lần chạy thứ hai cùng video xong trong 5 giây; kiểm thử TN7.
```

```text
/speckit.plan Dùng hls.js ở trình duyệt, FFmpeg tạo phân đoạn fMP4, phát qua REST của Spring Boot. Bộ nhớ đệm nằm trong SeaweedFS, tra khóa bằng một lớp CacheService dùng ArtifactStore. Single-flight bằng khóa trong H2. Viết kiểm thử tự động cho thứ tự phân đoạn khi worker xong lệch thứ tự, và cho việc đổi phiên bản prompt làm mất hiệu lực bộ nhớ đệm.
```
