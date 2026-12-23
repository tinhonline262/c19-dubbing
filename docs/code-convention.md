# Quy ước mã

Nền là [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html). Chỗ nào
tệp này nói khác thì theo tệp này. Ranh giới module và SOLID nằm ở
[architecture.md](architecture.md).

## Ngôn ngữ

| Viết bằng tiếng Anh | Viết bằng tiếng Việt |
| --- | --- |
| Tên package, lớp, phương thức (kể cả phương thức ca thử), biến, hằng | Chú thích và Javadoc |
| Tên tệp mã, khóa cấu hình, biến môi trường | Thông báo log, ngoại lệ và ca thử |
| Đường dẫn REST, trường JSON, bảng và cột, `.proto`, cột CSV | Tài liệu, spec, mô tả PR, commit |

Tiếng Việt không dấu trong định danh cũng là tiếng Việt: viết `healthEndpointReportsUp`,
không viết `healthTraVeUp`. Thuật ngữ dùng đúng từ trong [design.md](design.md): `lease`,
`segment`, `utterance`, `slot`, `drift`, `artifact`.

## Đặt tên

| Loại | Quy ước | Ví dụ |
| --- | --- | --- |
| Package | `vn.c19.<module>[.<nhóm>]`, chữ thường | `vn.c19.core.port` |
| Lớp, record, enum | `UpperCamelCase`, danh từ | `FrameDecoder`, `LeaseReaper` |
| Interface | Không tiền tố `I` | `ArtifactStore` |
| Bản cài đặt | Công nghệ + tên interface | `LocalArtifactStore`, `S3ArtifactStore` |
| Phương thức | `lowerCamelCase`, bắt đầu bằng động từ | `renewLease`, `computeSlot` |
| Trả `boolean` | `is`, `has`, `can` | `isExpired` |
| Hằng | `UPPER_SNAKE_CASE` | `HEADER_LENGTH` |
| Số có đơn vị | Ghi đơn vị trong tên, hoặc dùng `Duration` | `slotMs`, `sizeBytes`, `amountCents` |
| Từ viết tắt | Viết như một từ | `LdtpServer`, `jobId` |
| Lớp ca thử | `<Lớp hoặc hành vi>Test` | `FrameDecoderTest` |
| Phương thức ca thử | Câu khẳng định hành vi, không tiền tố `test` | `rejectsFrameWithBadCrc` |

| Ngoài Java | Quy ước | Ví dụ |
| --- | --- | --- |
| Khóa cấu hình | `kebab-case` dưới `c19.` | `c19.ldtp.hello-timeout` |
| Biến môi trường | `UPPER_SNAKE_CASE` | `C19_STORE_TYPE` |
| REST | Chữ thường, danh từ số nhiều, có phiên bản | `/api/v1/jobs/{id}` |
| Trường JSON | `lowerCamelCase` | `durationMs` |
| Bảng, cột, cột CSV | `snake_case` | `drift_ms` |
| `.proto` | Message `UpperCamelCase`, trường `snake_case`, enum `UPPER_SNAKE_CASE` | `lease_seconds` |
| Mã lỗi LDTP | `UPPER_SNAKE_CASE` | `BAD_CRC` |
| Hàm shell | `snake_case`; tệp bắt đầu bằng `set -euo pipefail` | `setup_env` |

## Định dạng

- UTF-8, xuống dòng LF, thụt 4 dấu cách, không tab.
- Dòng tối đa 120 ký tự.
- `if`, `for`, `while` luôn có ngoặc nhọn; ngoặc mở nằm cùng dòng.
- Mỗi tệp một lớp cấp cao nhất.
- Không `import *`. `import static` đứng trước, cách một dòng, rồi `import` thường, mỗi nhóm
  xếp theo bảng chữ cái.

## Viết Java

- Dữ liệu bất biến dùng `record`. Trường không đổi thì khai `final`.
- Phụ thuộc truyền qua constructor; mã chính không tiêm vào trường.
- Trả danh sách rỗng thay vì `null`. `Optional` chỉ dùng làm kiểu trả về.
- Không nuốt ngoại lệ. Bắt `InterruptedException` thì ném tiếp hoặc đặt lại cờ ngắt.
- Tài nguyên đóng được thì mở bằng `try-with-resources`.
- Giới hạn và thời hạn đọc từ cấu hình. Gọi FFmpeg bằng `ProcessBuilder`, không qua shell.

## Migration

- Tên tệp: `V<số issue ba chữ số>__<việc_làm>.sql`, ví dụ `V054__jobs.sql`. Tệp thứ hai của cùng issue: `V054_1__...`. Nhờ
  vậy hai PR làm song song không bao giờ trùng số.
- Bật `spring.flyway.out-of-order: true`, vì issue số nhỏ có thể merge sau issue số lớn. Không bật thì Flyway từ chối khởi
  động (đã thử với Flyway 12.11.0).
- Bảng mà migration cần phải được tạo ở issue số nhỏ hơn: database mới chạy theo số, không theo thứ tự merge.
- Không sửa tệp đã merge. Thêm cột trước, đổi mã sau, bỏ cột ở lần deploy kế tiếp.
- Chỉ dùng cú pháp chạy được trên cả H2 và PostgreSQL.

## Log

- `coordinator`, `worker`: SLF4J (Logback). `core`, `protocol`: `System.Logger`, đã được đưa vào
  cùng đầu ra. `System.out` và `System.err` chỉ cho đầu ra của công cụ dòng lệnh.
- Cấu hình chung ở module `logging`: mặc định in chữ, `LOG_FORMAT=json` in mỗi sự kiện một dòng
  JSON ra stdout, `LOG_LEVEL` đổi mức (mặc định `INFO`).
- Khóa MDC: `jobId`, `taskId`, `attempt`, `worker`, `connId`. Chỉ đặt bằng `LogContext` trong
  try-with-resources; chuyển việc sang luồng khác thì mở lại ở luồng đó.
- **Không ghi** token, mật khẩu, khóa API, lời giảng hay prompt, kể cả trong thông báo ngoại lệ.
  Giữ các giá trị đó trong `Sensitive` để `toString` không in ra. Việc che tự động chỉ nhận ra
  khóa (theo nhãn, dạng khóa quen thuộc, giá trị biến môi trường), không nhận ra lời giảng.
- Không log nguyên thân yêu cầu hay phản hồi của LLM; chỉ log mã, độ dài, số câu.

## Chú thích

- Ghi lý do, không kể lại mã.
- Kiểu công khai của `core` và `protocol` có Javadoc khi tên chưa nói đủ.
- Không để mã bị chú thích bỏ. `TODO` phải kèm số issue.

## Ca thử

- Mỗi ca thử kiểm một hành vi; thứ tự chạy không ảnh hưởng kết quả.
- Không `sleep` để chờ kết quả; dùng đồng hồ giả hoặc chờ có thời hạn.
- Mỗi port có một lớp ca thử hợp đồng trừu tượng, mọi bản cài đặt đều chạy qua.

## README của từng thành phần

Mỗi module và `deploy/` có `README.md`: trạng thái, trách nhiệm, ràng buộc, cách chạy. PR đổi một
trong các điều đó thì sửa README cùng lúc. Chi tiết thiết kế thì link sang `docs/`, không chép lại.

## Nhánh, commit, PR

- Nhánh `NNN-ten`, trùng thư mục `specs/NNN-ten`; `NNN` là số issue.
- Tiêu đề commit và PR: `loại(phạm-vi): mô tả`, ví dụ `feat(ldtp): nối lại khi đứt mạng`. Loại:
  `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `build`, `ci`, `chore`, `revert`.
