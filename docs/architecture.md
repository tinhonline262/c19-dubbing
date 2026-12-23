# Kiến trúc mã và mở rộng

Thêm một ngôn ngữ mà động cơ sẵn có đã hỗ trợ thì chỉ sửa `languages.yml` và tải mô hình. Bản đầu chỉ làm Việt sang Anh, nhưng mã ngôn ngữ và mã giọng đi xuyên suốt hệ thống ngay từ ngày đầu.

Phần lõi dưới đây đã biên dịch và chạy thử với tiếng Nhật giả định bằng Java 21. Chưa thử mô hình tiếng Nhật thật.

## Lõi và các cửa

*Diagram: Mọi phụ thuộc đi vào lõi; lõi không biết Spring hay mô hình AI (Chiều phụ thuộc giữa lõi, cửa vào và cửa ra)*

![Mọi phụ thuộc đi vào lõi; lõi không biết Spring hay mô hình AI](images/layers.png)

Cửa vào\
Cửa ra\
Module core: chỉ Java thuần\
REST, SSE, HLS · Spring Boot\
LDTP · Netty\
gRPC · giao việc cho worker\
usecase · xếp job, giao việc, khớp câu\
model · Job, DubSpec, Lang, Voice\
port · interface cho mọi thứ bên ngoài\
Mô hình AI · sherpa-onnx, LLM\
Kho tệp · ổ đĩa, SeaweedFS\
Dữ liệu, cấu hình · H2, languages.yml\
Mũi tên là chiều phụ thuộc trong mã: bên ngoài biết lõi, lõi không biết bên ngoài.

```text
core/            model, usecase, port. pom.xml không khai báo thư viện nào
protocol/        khung LDTP, Java thuần
dispatch-api/    dispatch.proto
coordinator/     Spring Boot: cửa vào REST, LDTP, gRPC; cửa ra H2, kho tệp, LLM, FFmpeg
worker/          cửa ra sherpa-onnx; vòng xin việc
client-cli/, loadtest/, extension/
```

`core` không có thư viện nào trong `pom.xml`, nên lỡ dùng Spring hay Netty trong lõi là không biên dịch được. Mọi lớp được nối với nhau ở một chỗ: `CoordinatorConfig` và `WorkerMain`.

## SOLID áp vào đâu

| Nguyên tắc | Trong dự án | Dấu hiệu vi phạm |
| --- | --- | --- |
| S: một lý do để sửa | `SlotPolicy` chỉ tính khớp câu, `HlsPublisher` chỉ nối đoạn | Lớp `JobService` vừa gọi FFmpeg vừa viết SQL |
| O: thêm mà không sửa | Giọng mới là một mục cấu hình, động cơ mới là một lớp mới | `if (lang.equals("en"))` hoặc `switch` theo tên động cơ |
| L: thay được cho nhau | Mọi bản cài đặt một port qua cùng một bộ ca thử | Bản S3 trả `null` khi thiếu tệp, bản ổ đĩa lại ném lỗi |
| I: interface nhỏ | Tách `SpeechRecognizer` và `SpeechSynthesizer` | Một `AiService` có 12 hàm, lớp giả phải viết đủ cả 12 |
| D: phụ thuộc interface | Use case nhận port qua constructor | `new GeminiClient()` nằm trong use case |

**Chỉ tạo interface** khi nó che một thứ bên ngoài (mạng, ổ đĩa, mô hình, đồng hồ) hoặc đã có hai bản cài đặt. Lớp tính toán như `SlotPolicy` để lớp thường.

## Các kiểu và port chính

```java
record Lang(String tag) {}                    // BCP 47: vi, en, ja, pt-BR; kiểm tra khi tạo
record Voice(String id, Lang lang, String engine, String model, double charsPerSecond) {}
record DubSpec(Lang source, Lang target, String voiceId) {}
record Capability(String kind, String key) {} // TRANSCRIBE:vi, SYNTHESIZE:en-lessac

interface SpeechRecognizer  { Set<Lang> languages(); List<Line> recognize(Path wav, Lang lang); }
interface SpeechSynthesizer { String engine(); Path synthesize(String text, Voice voice, double speed); }
interface Translator        { List<Line> translate(List<Line> lines, Lang from, Lang to, double maxCharsPerSecond); }
interface LanguageCatalog   { Optional<Voice> voice(String id); Set<Lang> sources(); }
```

`ArtifactStore`, `JobRepository` và `MediaSource` theo cùng cách. Lúc khởi động, hệ thống gom các `SpeechSynthesizer` vào một bảng theo `engine()`; giọng nào ghi động cơ nào thì tra bảng đó.

## Đa ngôn ngữ

```yaml
# languages.yml, dùng chung cho điều phối và xử lý
recognizers:
  vi: {engine: sherpa-zipformer, model: zipformer-vi-30m}
voices:
  en-lessac: {language: en, engine: piper,  model: en_US-lessac-medium, chars-per-second: 19}
  en-kokoro: {language: en, engine: kokoro, model: kokoro-82m,          chars-per-second: 17.5}
```

- **Mỗi job là một `DubSpec`:** một bài giảng, một ngôn ngữ đích, một giọng. Thêm tiếng Nhật cho bài đã có bản tiếng Anh là một job mới; bước chép lời trúng cache nên không làm lại.
- **Giao đúng việc:** worker khai báo `Capability` khi đăng ký và chỉ nhận việc nó có mô hình. Việc không có worker nào làm được thì job báo rõ lý do sau 5 phút.
- **Tốc độ nói theo từng giọng:** `chars-per-second` là số đo, không suy từ ngôn ngữ khác. Tiếng Nhật và tiếng Trung có số ký tự mỗi giây thấp hơn nhiều.
- **Prompt dịch:** một mẫu chung nhận tên hai ngôn ngữ, cộng `glossary/{lang}.yml` cho thuật ngữ. Không viết prompt riêng cho từng cặp.
- **Tên tệp và cache:** `subs.{lang}.vtt`, `audio.{voiceId}.m4a`. Khóa cache bản dịch và TTS có mã ngôn ngữ hoặc mã giọng.
- **Giao diện:** API trả mã lỗi, còn câu chữ nằm trong tệp ngôn ngữ của web và tiện ích.

## Muốn mở rộng thì sửa gì

| Muốn | Sửa | Không đụng |
| --- | --- | --- |
| Thêm tiếng Nhật, giọng Piper hoặc Kokoro | `languages.yml`, tải mô hình, `glossary/ja.yml` | Mã Java, `.proto`, cơ sở dữ liệu |
| Dịch Anh sang Việt | Thêm `en` vào `recognizers`, thêm một giọng `vi` | Mã Java, nếu động cơ đã có |
| Động cơ TTS mới | Một lớp `SpeechSynthesizer`, một mục cấu hình | Lập lịch, pipeline |
| Đổi nhà cung cấp LLM | Một lớp `Translator` | Pipeline, cache |
| H2 sang PostgreSQL | Cấu hình, kiểm lại các tệp Flyway | Use case |
| Thêm bước, ví dụ tách nhạc nền | Một lớp `Stage`, một dòng trong thứ tự pipeline | Các bước khác |
| Trang video mới cho tiện ích | Một tệp JSON hoặc một adapter | Lõi tiện ích |

Với ngôn ngữ mới vẫn phải làm tay: đo tốc độ đọc, nghe thử 20 câu, kiểm giấy phép mô hình, và kiểm cách ngắt câu.

## Nâng cấp mà không vỡ

- **LDTP:** `HELLO` mang số phiên bản; máy chủ nhận bản hiện tại và bản liền trước.
- **gRPC:** chỉ thêm trường mới, không đổi nghĩa và không dùng lại số trường đã bỏ. Nâng máy điều phối trước, worker sau.
- **REST:** thêm trường thì giữ `/api/v1`; đổi hoặc bỏ trường thì mở `/api/v2`.
- **Cơ sở dữ liệu:** Flyway. Mỗi thay đổi phải chạy được với cả bản mã cũ, vì deploy có thể quay lui.
- **Tính năng dở dang:** ẩn sau cờ cấu hình, để nhánh nhỏ vẫn merge được vào `main`.

## Kiểm thử giữ thiết kế

- **Ca thử hợp đồng:** một lớp thử trừu tượng cho mỗi port, mọi bản cài đặt đều chạy qua, kể cả bản giả.
- **Ca thử mở rộng:** nạp một `languages.yml` có ngôn ngữ giả `ja` và chạy cả pipeline bằng động cơ giả. Phải sửa mã mới chạy được thì thiết kế đã hỏng.
- **Ca thử lõi:** chạy không cần Spring, mạng hay mô hình.

## Chưa làm vội

Không làm nạp plugin JAR lúc chạy, không tách microservice, không dùng message broker, không dựng hàng loạt interface cho tương lai. Ranh giới `core` và `port` đủ để thêm những thứ đó khi thật sự cần.
