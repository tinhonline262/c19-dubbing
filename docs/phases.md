# Các phase cần duyệt

Dự án có 7 phase chính nối tiếp và 1 phase tiện ích chạy song song; P8 đưa vào vận hành sau khi nộp. Phase sau chỉ bắt đầu khi phase trước qua cổng; code và đo xong trước kỳ nghỉ Tết 4/2.

## Tổng quan

| Phase | Kết quả | Thời gian | Cổng phải qua | Duyệt |
| --- | --- | --- | --- | --- |
| P0 Nền tảng | Repo, khung mã, staging, bản thử AI | 23–27/12 | Staging sống; có số WER và RTF thật | Chờ duyệt |
| P1 Kênh tệp TCP | Tải lên, nối lại, tải xuống bằng CLI | 28/12–6/1 | TN3, TN6 đạt | Chờ duyệt |
| P2 Phân việc và chép lời | 3 máy chép lời song song, có phụ đề Việt | 7–15/1 | TN4 đạt | Chờ duyệt |
| P3 Dịch, đọc, ghép | Video 5 phút có tiếng Anh | 16–25/1 | Chạy trọn chuỗi, lệch p95 không quá 800 ms | Chờ duyệt |
| P4 Bảo mật và web | TLS, đăng nhập, trang web | 26–31/1 | PI-1 đến PI-4 đạt | Chờ duyệt |
| P5 Đo kiểm | Số liệu trên 4 laptop | 1–3/2 | Đủ CSV, mỗi cấu hình 3 lần | Chờ duyệt |
| P6 Báo cáo và nộp | Báo cáo, slide, nhật ký AI, mã nguồn | 11–18/2 | Giải nén chạy được trên máy khác | Chờ duyệt |
| P7 Web demo và tiện ích | Nghe tiếng Anh ngay trên trang | 7–31/1, song song | Lệch p95 dưới 200 ms | Chờ duyệt |
| P8 Vận hành | Nginx làm cổng vào, Tailscale, cân bằng tải | Sau khi nộp | Tắt một máy điều phối, job vẫn xong | Chờ duyệt |

## Bạn duyệt ở hai lúc trong mỗi phase

1. **Trước khi viết mã:** đọc `spec.md` và `plan.md` trong PR đầu tiên của phase. Chưa đồng ý thì chưa chạy `/speckit.implement`.
2. **Trước khi sang phase mới:** xem bằng chứng của cổng, gồm tệp CSV, ảnh hoặc video quay màn hình đính trong PR cuối.

Mỗi PR dưới khoảng 400 dòng và tự chạy được. Trễ quá 3 ngày ở một cổng thì cắt phạm vi, không dời các phase sau.

## P0: Nền tảng, 23–27/12

| PR | Nội dung |
| --- | --- |
| 0.1 | Tài liệu trong `docs/` và hiến pháp |
| 0.2 | Khung Maven 7 module, mỗi module một ca thử |
| 0.3 | Bật deploy, staging trả lời `/actuator/health` |
| 0.4 | Kết quả bản thử AI trong `docs/experiments/` |

Bản thử AI là một chương trình Java chạy trên một máy, để ở nhánh riêng và không merge. Phần dịch có thể làm tay, nên chưa cần khóa API.

**Cổng:** nghe hiểu được video 3 phút; ghi được WER của Zipformer và RTF trên từng laptop; chốt lại mốc F2, F3.

## P1: Kênh tệp TCP, 28/12–6/1

| PR | Nội dung |
| --- | --- |
| 1.1 | Tách và ghép khung LDTP, ca thử dữ liệu đến từng byte, dính khung, sai CRC |
| 1.2 | Máy chủ Netty: `HELLO`, xác thực, `PING`, các thời hạn |
| 1.3 | Tải lên: cửa sổ, ACK sau khi ghi đĩa, kiểm SHA-256 |
| 1.4 | Nối lại sau khi đứt và tải xuống |
| 1.5 | CLI |
| 1.6 | 50 client mô phỏng, xuất CSV, ảnh Wireshark |

**Cổng:** 50 client không lỗi giao thức; ngắt ở 25%, 50%, 90% đều nối lại được và gửi lại không quá 2 MiB.

## P2: Phân việc và chép lời, 7–15/1

| PR | Nội dung |
| --- | --- |
| 2.1 | `core`: job, ngôn ngữ, giọng; lưu H2 bằng Flyway |
| 2.2 | `dispatch.proto`, hàng đợi, mượn việc, thu hồi việc quá hạn |
| 2.3 | FFmpeg cắt đoạn; kho tệp local và S3 |
| 2.4 | Worker xin việc, VAD và chép lời |
| 2.5 | REST tạo và xem job, tiến độ SSE, phụ đề Việt |
| 2.6 | Docker cho worker, chạy trên 3 laptop |

**Cổng:** tắt một máy giữa chừng thì việc được giao lại trong 40 giây, không mất đoạn nào; kết quả trả muộn bị từ chối.

## P3: Dịch, đọc, ghép, 16–25/1

| PR | Nội dung |
| --- | --- |
| 3.1 | Tính chỗ trống, tốc độ, độ lệch; xuất CSV |
| 3.2 | Dịch bằng bản giả, rồi LLM thật; kiểm JSON trả về |
| 3.3 | Đọc bằng Piper và Kokoro, cache từng câu |
| 3.4 | Ghép video và phụ đề Anh |
| 3.5 | LLM lỗi thì vào `DEGRADED`, có nút dịch lại |

**Cần trước 16/1:** một khóa API cho LLM dịch.

**Cổng:** video 5 phút chạy từ tải lên tới tải về; độ lệch p95 không quá 800 ms; rút khóa API thì vẫn tải được video gốc và phụ đề Việt.

## P4: Bảo mật và web, 26–31/1

| PR | Nội dung |
| --- | --- |
| 4.1 | TLS cho REST, LDTP và gRPC |
| 4.2 | Đăng nhập, JWT, không xem được job của người khác |
| 4.3 | Trang web: danh sách, tiến độ, xem và tải kết quả |
| 4.4 | Bốn ca prompt injection, quá tải trả 429 |
| 4.5 | README chạy được trên máy khác |

**Cổng:** PI-1 đến PI-4 đạt. Đây cũng là lúc đầu tiên được tạo tag production; trước đó cổng 9000 chưa có TLS nên chỉ chạy staging.

## P5: Đo kiểm, 1–3/2

Đóng băng mã ở một commit rồi đo TN1, TN2, TN5, chạy lại TN3, TN4, TN6. Hai buổi 1/2 và 3/2 cần đủ 4 laptop. TN7 chỉ đo nếu P7 xong phần phát cuốn chiếu.

**Cổng:** mỗi cấu hình 3 lần, CSV ghi mã commit và cấu hình máy.

## P6: Báo cáo và nộp, 11–18/2

Mỗi phase trên viết luôn mục báo cáo của mình, nên P6 chỉ còn mục 1, 8, 9, 10, slide và quay thử. Nộp ngày 18/2, sớm một ngày so với hạn 19/2.

## P7: Web demo và tiện ích, 7–31/1

| PR | Nội dung | Cần có trước |
| --- | --- | --- |
| 7.1 | Web demo với một bài mẫu làm sẵn | P0 |
| 7.2 | Tiện ích phát và đồng bộ bài đã xong | 7.1 |
| 7.3 | Máy chủ xuất HLS chỉ âm thanh | P3 |
| 7.4 | Nghe phần đã xong, nút gửi xử lý | 7.3 |

Hai PR đầu dùng tệp mẫu nên không phải chờ máy chủ. Một người làm riêng phase này; P3 trễ thì dừng ở 7.2 và người đó quay lại giúp P3. YouTube và Udemy để sau khi nộp.

## P8: Vận hành, sau khi nộp

Thiết kế và tiêu chí ở [operations.md](operations.md).

| PR | Nội dung |
| --- | --- |
| 8.1 | Đưa cấu hình Nginx vào `deploy/`, ACL Tailscale |
| 8.2 | Rate limit và IP thật; đạt tiêu chí V1 |
| 8.3 | H2 sang PostgreSQL, mượn việc bằng `SKIP LOCKED` |
| 8.4 | Quyền giữ job, tiến độ qua `LISTEN/NOTIFY`, tệp tải dở ở kho chung |
| 8.5 | Hai máy điều phối sau Nginx; đạt tiêu chí V2 |

**Cổng:** tắt một máy điều phối giữa chừng, job vẫn xong và không mất đoạn nào.

## Công cụ thêm theo phase

Chỉ thêm khi tới phase cần dùng, vì mỗi công cụ đều tốn công bảo trì.

| Công cụ | Dùng cho | Phase |
| --- | --- | --- |
| JaCoCo | Đo độ phủ ca thử | P0, đã có |
| [Toxiproxy](https://github.com/Shopify/toxiproxy) | Cắt mạng sau đúng N byte, thêm trễ, bóp băng thông (TN6) | P1 |
| [buf](https://github.com/bufbuild/buf) | CI chặn PR làm hỏng `.proto` cũ | P2 |
| Testcontainers | Chạy SeaweedFS thật trong ca thử | P2 |
| [WireMock](https://github.com/wiremock/wiremock) | Giả LLM trả lỗi, chậm hoặc JSON sai | P3 |
| Playwright | Thử trang web và tiện ích | P4, P7 |
| [k6](https://github.com/grafana/k6) | Tải REST, không dùng cho LDTP | P4 |
| Prometheus, Grafana | Chỉ khi còn thời gian; CSV đủ cho báo cáo | P5 |

- **SonarQube:** nếu dùng thì dùng bản Cloud, không tự cài trên server (tốn ít nhất 4 GB RAM).
  Gói cho dự án mã nguồn mở cần giấy phép được OSI công nhận; repo dùng MIT nên đủ điều kiện này.
- **Không dùng:** jqwik (tác giả không muốn agent AI dùng), JMeter và Gatling (trùng k6).

## Bốn quyết định cần bạn chốt

| Quyết định | Đề xuất | Lý do | Duyệt |
| --- | --- | --- | --- |
| Có làm P7 trong đồ án không | Có, nếu nhóm từ 3 người | Ngoài 5 chức năng chính, chỉ làm khi không lấy người của P1–P4 | Chờ duyệt |
| Giọng mặc định | Piper; đo cả Kokoro | Piper nhanh hơn khoảng 9 lần, Kokoro mới cho thấy lợi ích chia máy | Chờ duyệt |
| Production mở khi nào | Sau cổng P4 | Trước đó chưa có TLS và đăng nhập đầy đủ | Chờ duyệt |
| Cắt gì khi trễ | P7, rồi trang web, rồi phụ đề Anh | Giữ giao thức, phân việc và số liệu, là phần chấm nặng | Chờ duyệt |
