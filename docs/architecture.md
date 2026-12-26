# Kiến trúc mã và mở rộng

Thêm một ngôn ngữ mà động cơ sẵn có đã hỗ trợ thì chỉ sửa `languages.yml` và tải mô hình. Bản đầu chỉ làm Việt sang Anh, nhưng mã ngôn ngữ và mã giọng đi xuyên suốt hệ thống ngay từ ngày đầu.

Phần lõi dưới đây đã biên dịch và chạy thử với tiếng Nhật giả định bằng Java 21. Chưa thử mô hình tiếng Nhật thật.

## Lõi và các cửa

![Mọi phụ thuộc đi vào lõi; lõi không biết Spring hay mô hình AI](images/layers.png)

```text
core/            model, usecase, port. pom.xml không khai báo thư viện nào
logging/         cấu hình log chung, che khóa, khóa MDC
protocol/        khung LDTP, Java thuần
dispatch-api/    dispatch.proto
coordinator/     Spring Boot: cửa vào REST, LDTP, gRPC; cửa ra H2, kho tệp, LLM
worker/          cửa ra sherpa-onnx, FFmpeg; vòng xin việc
client-cli/, loadtest/, extension/
```

`core` không có thư viện nào trong `pom.xml`, nên lỡ dùng Spring hay Netty trong lõi là không biên dịch được. Mọi lớp được nối với nhau ở một chỗ: `CoordinatorConfig` và `WorkerMain`.

## Gói trong máy điều phối

| Gói `vn.c19.coordinator` | Việc | Chỉ gói này được dùng |
| --- | --- | --- |
| `web` | REST và SSE: đọc yêu cầu, gọi use case, trả mã lỗi | `HttpServletRequest`, `SseEmitter` |
| `security` | Đăng nhập, phiên, chặn quyền theo đường dẫn | Spring Security |
| `persistence` | Bản JDBC của các port, `UnitOfWork` | `JdbcClient`, `java.sql` |
| `storage` | `LocalArtifactStore`, `S3ArtifactStore` | SDK S3 |
| `transfer` | Kênh tệp LDTP | Netty |
| `dispatch` | Kênh phân việc | gRPC |
| `translation` | Gọi Gemini | HTTP client |
| `payment` | Gọi Paddle, kiểm chữ ký webhook | HTTP client |
| `config` | Nối dây | thấy mọi gói |

Luật nghiệp vụ, kể cả thứ tự các bước của job và luật trừ credit, nằm trong `core/usecase`. Một yêu cầu đi theo một chiều:
`web` → use case → port → bản cài đặt. Cần ghi nhiều bảng cùng lúc thì use case bọc trong port `UnitOfWork`, để `core` không
phải biết Spring.

## SOLID áp vào đâu

| Nguyên tắc | Trong dự án | Dấu hiệu vi phạm |
| --- | --- | --- |
| S: một lý do để sửa | `SlotPolicy` chỉ tính khớp câu, `HlsPublisher` chỉ nối đoạn | Lớp `JobService` vừa gọi FFmpeg vừa viết SQL |
| O: thêm mà không sửa | Giọng mới là một mục cấu hình, động cơ mới là một lớp mới | `if (lang.equals("en"))` hoặc `switch` theo tên động cơ |
| L: thay được cho nhau | Mọi bản cài đặt một port qua cùng một bộ ca thử | Bản S3 trả `null` khi thiếu tệp, bản ổ đĩa lại ném lỗi |
| I: interface nhỏ | Tách `SpeechRecognizer` và `SpeechSynthesizer`; `PaymentGateway` (mua lẻ) và `SubscriptionGateway` (gói tháng) | Một `AiService` có 12 hàm, lớp giả phải viết đủ cả 12 |
| D: phụ thuộc interface | Use case nhận port qua constructor | `new GeminiClient()` hoặc `@Transactional` nằm trong use case |

**Chỉ tạo interface** khi nó che một thứ bên ngoài (mạng, ổ đĩa, mô hình, đồng hồ) hoặc đã có hai bản cài đặt. Lớp tính toán như `SlotPolicy`, `CreditPolicy` để lớp thường.

## Mẫu thiết kế dùng ở đâu

Chỉ dùng mẫu khi nó gỡ một vấn đề đang có. Tên mẫu không xuất hiện trong tên lớp.

| Mẫu | Ở đâu | Gỡ vấn đề gì |
| --- | --- | --- |
| Ports and Adapters | `core/port` và các gói của `coordinator`, `worker` | Thử lõi mà không cần mạng, đĩa, mô hình |
| Strategy | `SpeechSynthesizer`, `Translator`, `ArtifactStore`, `PaymentGateway` | Đổi động cơ, kho hoặc cổng thanh toán bằng cấu hình |
| Decorator | `BudgetedTranslator` bọc `Translator` | Thêm trần chi phí mà không sửa bản gọi Gemini |
| State | Bảng chuyển trạng thái của job | Chuyển sai trạng thái bị từ chối ở một chỗ |
| Repository | `JobRepository`, `AccountRepository` | SQL không lọt ra ngoài gói `persistence` |
| Unit of Work | Trừ credit và đổi trạng thái; thao tác quản trị và nhật ký | Hai việc cùng xong hoặc cùng không |
| Sổ bút toán chỉ thêm | `CreditLedger` | Số dư giải thích được, không mất dấu |
| Observer | `JobEvents` | Chuỗi xử lý không biết ai đang xem tiến độ |
| Khóa chống lặp | Bút toán, webhook, đơn mua | Cùng một việc tới hai lần chỉ tính một lần |

Không dùng Singleton tự viết (Spring lo vòng đời), Abstract Factory, CQRS, Event Sourcing hay Mediator.

## Các kiểu và port chính

```java
record Lang(String tag) {}                    // BCP 47: vi, en, ja, pt-BR; kiểm tra khi tạo
record Voice(String id, Lang lang, String engine, String model, String lexicon, double charsPerSecond) {}
record DubSpec(Lang source, Lang target, String voiceId) {}
record Capability(String kind, String key) {} // TRANSCRIBE:vi, SYNTHESIZE:en-ljspeech

interface SpeechRecognizer  { Set<Lang> languages(); List<Line> recognize(Path wav, Lang lang); }
interface SpeechSynthesizer { String engine(); Path synthesize(String text, Voice voice); }  // luôn ở tốc độ gốc; co lại là việc của TempoStretch
interface Translator        { void translate(List<Line> lines, Lang from, Lang to, Consumer<Line> onTranslated, Consumer<Line> onCleaned); }  // gọi cho từng câu đã kiểm; hai dòng độc lập, mỗi dòng theo thứ tự
interface LanguageCatalog   { Optional<Voice> voice(String id); Set<Lang> sources(); }
```

`ArtifactStore`, `JobRepository` và `MediaSource` theo cùng cách. Lúc khởi động, hệ thống gom các `SpeechSynthesizer` vào một bảng theo `engine()`; giọng nào ghi động cơ nào thì tra bảng đó.

## Đa ngôn ngữ

```yaml
# languages.yml, dùng chung cho điều phối và xử lý
recognizers:
  vi: {engine: sherpa-zipformer, model: zipformer-vi-30m}
voices:
  en-ljspeech: {language: en, engine: piper,  model: en_US-ljspeech-medium, lexicon: lexicon-en-gb.txt, chars-per-second: 16}
  en-kokoro:   {language: en, engine: kokoro, model: kokoro-en-v0_19,       lexicon: lexicon-en-us.txt, chars-per-second: 17}   # Phase 2
```

- **Mỗi job là một `DubSpec`:** một bài giảng, một ngôn ngữ đích, một giọng. Thêm tiếng Nhật cho bài đã có bản tiếng Anh là một job mới, chép sang lời Việt đã có nên không chép lời lại.
- **Giao đúng việc:** worker khai báo `Capability` khi đăng ký và chỉ nhận việc nó có mô hình. Việc không có worker nào làm được thì job báo rõ lý do sau 5 phút.
- **Tốc độ nói theo từng giọng:** `chars-per-second` là số đo, không suy từ ngôn ngữ khác. Tiếng Nhật và tiếng Trung có số ký tự mỗi giây thấp hơn nhiều.
- **Từ điển theo từng giọng:** giọng học bằng âm vị kiểu nào thì phải dùng từ điển kiểu đó, nếu không sẽ đọc sai rất nhiều từ.
- **Prompt dịch:** một mẫu chung nhận tên hai ngôn ngữ, cộng bảng thuật ngữ nếu có. Không viết prompt riêng cho từng cặp.
- **Tên tệp và bộ nhớ đệm:** tên phụ đề và khóa bộ nhớ đệm có mã ngôn ngữ hoặc mã giọng, và luôn có mã chủ sở hữu.
- **Giao diện:** API trả mã lỗi, còn câu chữ nằm trong tệp ngôn ngữ của web và tiện ích.

## Muốn mở rộng thì sửa gì

| Muốn | Sửa | Không đụng |
| --- | --- | --- |
| Thêm tiếng Nhật, giọng Piper hoặc Kokoro | `languages.yml`, tải mô hình, `glossary/ja.yml` | Mã Java, `.proto`, cơ sở dữ liệu |
| Dịch Anh sang Việt | Thêm `en` vào `recognizers`, thêm một giọng `vi` | Mã Java, nếu động cơ đã có |
| Động cơ TTS mới | Một lớp `SpeechSynthesizer`, một mục cấu hình | Lập lịch, pipeline |
| Đổi nhà cung cấp LLM | Một lớp `Translator` | Pipeline, cache |
| Đổi cổng thanh toán | Một lớp `PaymentGateway`, một mục cấu hình | Đơn mua, sổ credit, giao diện |
| Bán gói theo tháng, credit hết hạn | Loại bút toán mới, port `SubscriptionGateway` | Bút toán cũ, cách tính số dư |
| Thêm cách đăng nhập khác Google | Cấu hình đăng nhập, một cột ở bảng tài khoản | Job, credit: chỉ biết mã tài khoản |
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

## Luật được kiểm tự động

Các luật này thành ca thử ArchUnit; mỗi luật một ca thử.

1. `core` chỉ dùng `java.*` và chính nó; `core/model` không dùng `usecase` hay `port`.
2. `core` không lấy giờ bằng `Instant.now()` hay `System.currentTimeMillis()`; giờ đến từ `Clock` truyền vào.
3. `protocol`, `dispatch-api`, `worker` không dùng Spring.
4. Trong `coordinator`, các gói ngoài `config` không gọi lẫn nhau.
5. Thư viện ở cột cuối bảng "Gói trong máy điều phối" chỉ được dùng trong gói của nó.
6. Không tiêm vào trường: phụ thuộc đi qua constructor.
7. Port nào có bản cài đặt thì có lớp ca thử `<Port>Contract`, và mọi bản cài đặt đều chạy qua.

## Chưa làm vội

Không làm nạp plugin JAR lúc chạy, không tách microservice, không dùng message broker, không dựng hàng loạt interface cho tương lai. Ranh giới `core` và `port` đủ để thêm những thứ đó khi thật sự cần.
