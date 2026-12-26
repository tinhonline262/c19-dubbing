# Trạng thái job và dữ liệu

## Chuyển trạng thái

| Từ | Sang | Khi nào |
| --- | --- | --- |
| `UPLOADED` | `SPLITTING` | tới lượt |
| `SPLITTING` | `TRANSCRIBING` | đã có danh sách đoạn và đã trừ credit |
| `SPLITTING` | `FAILED` | không đủ credit, mã `INSUFFICIENT_CREDIT` |
| `TRANSCRIBING` | `TRANSLATING` | mọi đoạn đã chép lời |
| `TRANSCRIBING` | `MUXING` | cả bài không có tiếng nói |
| `TRANSLATING` | `SYNTHESIZING` | mọi câu đã có bản tiếng Anh hợp lệ; lúc này có thể đã đọc xong vài nhóm |
| `TRANSLATING` | `DEGRADED` | dịch lỗi sau mọi lần thử, mã `TRANSLATION_FAILED`; hoặc chạm trần chi phí tháng, mã `TRANSLATION_BUDGET` |
| `DEGRADED` | `TRANSLATING` | người dùng bấm dịch lại; câu đã dịch và nhóm đã đọc được giữ |
| `SYNTHESIZING` | `MUXING` | mọi nhóm đã đọc; không còn lời gọi viết ngắn hay nhóm đọc lại nào đang chờ |
| `MUXING` | `DONE` | đã lưu video kết quả |
| mọi trạng thái trừ `DONE`, `FAILED` | `FAILED` | tệp hỏng; một việc hỏng quá số lần cho phép; quản trị viên hủy, mã `CANCELLED` |

`DONE` và `FAILED` là trạng thái cuối. `DEGRADED` có video gốc và phụ đề Việt. Mọi chuyển khác bị từ chối.

Các câu liền nhau được gom thành nhóm đọc, mỗi nhóm vừa đủ 8 giây tiếng nói gốc. Bản dịch về dần từng câu; nhóm nào
đã đủ bản tiếng Anh thì được giao đi đọc ngay khi job còn ở `TRANSLATING`, nên `synthesizedCount` có thể tăng trước khi
job sang `SYNTHESIZING`. Vào `DEGRADED` thì việc đọc còn chờ bị hủy. Bản tiếng Việt đã thêm dấu câu về riêng; thiếu nó thì
phụ đề Việt dùng lời chép gốc, job vẫn xong.
Trừ và hoàn credit theo trạng thái xem [`billing.md`](../../../specs/089-credit-ledger/contracts/billing.md); phần này làm ở #89, trước đó chuỗi xử
lý bỏ qua bước trừ.

## Thêm ở phase sau

| Phase | Từ | Sang | Khi nào |
| --- | --- | --- | --- |
| 3 | `DONE` | `REVISING` | người dùng sửa lời; bản đang có vẫn xem và tải được |
| 3 | `REVISING` | `DONE` | bản mới xong thì thay bản cũ; đọc lại hỏng, hỏng quá số lần hoặc quản trị viên hủy thì giữ bản cũ và báo lỗi ở câu vừa sửa |
| 3 | tạo mới | `SYNTHESIZING` | bản giọng khác của một job đã `DONE` (#145): chép sang danh sách đoạn, lời và bản dịch |
| 5 | mọi đường vào | `MUXING` | thêm điều kiện: video đã tới đủ (`sourceReady`), khi tiếng được gửi trước (#201) |
| 5 | mọi trạng thái trước `MUXING`, kể cả `DEGRADED` | `FAILED` | video không tới đủ trong 24 giờ, mã `SOURCE_MISSING` |
| 5 | `MUXING` | `FAILED` | tiếng gửi trước không phải tiếng của video, mã `AUDIO_MISMATCH` |

- `REVISING` không bao giờ sang `FAILED`: bản đã xong vẫn dùng được. Đây là ngoại lệ của dòng cuối bảng trên.
- Viết ngắn lại câu dài (Phase 2, #118) diễn ra trong `TRANSLATING` và `SYNTHESIZING`, theo từng câu, không thêm trạng thái.
- Bản H.264 (Phase 5, #203) được tạo sau khi job đã `DONE`, không đổi trạng thái.
- Xem khi đang xử lý (Phase 3, #141) không thêm trạng thái: `Job` có thêm trường `readyMs`, số mili giây đầu
  video đã nghe được tiếng Anh. Trạng thái `PLAYABLE` trong bản mẫu của web được bỏ.
- Sửa lời không trừ thêm credit.

## Dữ liệu

| Kiểu | Trường |
| --- | --- |
| `Job` | `id`, `ownerId`, `title`, `state`, `sizeBytes`, `durationMs`, `voiceId`, `failureCode`, `createdAt`, `updatedAt` |
| `Segment` | `jobId`, `index` (từ 0), `startMs`, `durationMs`, `audioArtifactId` |
| `SpeechGroup` | `jobId`, `index` (từ 0), `speechArtifactId` |
| `Utterance` | `id`, `jobId`, `segmentIndex`, `groupIndex`, `startMs`, `endMs`, `sourceText`, `targetText`, `audioOffsetMs`, `audioMs`, `dubStartMs`, `dubEndMs`, `speed`, `driftMs` |
| `Lang` | `tag` theo BCP 47, ví dụ `vi`, `en` |
| `Voice` | `id`, `lang`, `engine`, `model`, `lexicon`, `charsPerSecond` |

- Mốc thời gian là mili giây tính từ đầu video, không phải từ đầu đoạn.
- `ownerId` là chuỗi do phần đăng nhập đưa ra, nơi khác không được đoán nghĩa: lúc đầu là `sub` của Google, từ
  #88 là mã tài khoản trong [`accounts.md`](../../../specs/088-accounts-sessions/contracts/accounts.md).
- `sourceText`, `targetText` bọc trong `Sensitive` để không lọt vào log.

## Việc giao cho máy xử lý

| Loại | Một việc cho mỗi | Đầu vào | Đầu ra |
| --- | --- | --- | --- |
| `SPLIT` | job | video gốc | danh sách đoạn, mỗi đoạn một WAV |
| `TRANSCRIBE` | đoạn | WAV của đoạn | các câu có mốc và lời Việt |
| `SYNTHESIZE` | nhóm đọc | các câu có lời Anh | một WAV chứa các câu nối tiếp, kèm vị trí từng câu |
| `MUX` | job | video gốc, mọi WAV đã đọc, vị trí từng câu | `dubbed.mp4` |

Dịch chạy ở máy điều phối, vì khóa LLM chỉ nằm ở đó.
