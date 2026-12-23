# Trạng thái job và dữ liệu, Phase 1

## Chuyển trạng thái

| Từ | Sang | Khi nào |
| --- | --- | --- |
| `UPLOADED` | `SPLITTING` | tới lượt |
| `SPLITTING` | `TRANSCRIBING` | đã có danh sách đoạn và đã trừ credit |
| `SPLITTING` | `FAILED` | không đủ credit, mã `INSUFFICIENT_CREDIT` |
| `TRANSCRIBING` | `TRANSLATING` | mọi đoạn đã chép lời |
| `TRANSCRIBING` | `MUXING` | cả bài không có tiếng nói |
| `TRANSLATING` | `SYNTHESIZING` | mọi câu đã có bản dịch hợp lệ |
| `TRANSLATING` | `DEGRADED` | dịch lỗi sau mọi lần thử, mã `TRANSLATION_FAILED`; hoặc chạm trần chi phí tháng, mã `TRANSLATION_BUDGET` |
| `DEGRADED` | `TRANSLATING` | người dùng bấm dịch lại |
| `SYNTHESIZING` | `MUXING` | mọi đoạn đã đọc |
| `MUXING` | `DONE` | đã lưu video kết quả |
| mọi trạng thái trừ `DONE`, `FAILED` | `FAILED` | tệp hỏng; một việc hỏng quá số lần cho phép; quản trị viên hủy, mã `CANCELLED` |

`DONE` và `FAILED` là trạng thái cuối. `DEGRADED` có video gốc và phụ đề Việt. Mọi chuyển khác bị từ chối.
Trạng thái `PLAYABLE` trong bản mẫu của web thuộc Phase 3. Trừ và hoàn credit theo trạng thái
xem [`billing.md`](../../../specs/089-credit-ledger/contracts/billing.md); phần này làm ở #89, trước đó chuỗi xử lý bỏ qua bước trừ.

## Dữ liệu

| Kiểu | Trường |
| --- | --- |
| `Job` | `id`, `ownerId`, `title`, `state`, `sizeBytes`, `durationMs`, `voiceId`, `failureCode`, `createdAt`, `updatedAt` |
| `Segment` | `jobId`, `index` (từ 0), `startMs`, `durationMs`, `audioArtifactId`, `speechArtifactId` |
| `Utterance` | `id`, `jobId`, `segmentIndex`, `startMs`, `endMs`, `sourceText`, `targetText`, `dubStartMs`, `dubEndMs`, `speed`, `driftMs` |
| `Lang` | `tag` theo BCP 47, ví dụ `vi`, `en` |
| `Voice` | `id`, `lang`, `engine`, `model`, `charsPerSecond` |

- Mốc thời gian là mili giây tính từ đầu video, không phải từ đầu đoạn.
- `ownerId` là chuỗi do phần đăng nhập đưa ra, nơi khác không được đoán nghĩa: lúc đầu là `sub` của Google, từ
  #88 là mã tài khoản trong [`accounts.md`](../../../specs/088-accounts-sessions/contracts/accounts.md).
- `sourceText`, `targetText` bọc trong `Sensitive` để không lọt vào log.

## Việc giao cho máy xử lý

| Loại | Một việc cho mỗi | Đầu vào | Đầu ra |
| --- | --- | --- | --- |
| `SPLIT` | job | video gốc | danh sách đoạn, mỗi đoạn một WAV |
| `TRANSCRIBE` | đoạn | WAV của đoạn | các câu có mốc và lời Việt |
| `SYNTHESIZE` | đoạn | các câu có lời Anh | một WAV chứa các câu nối tiếp, kèm vị trí từng câu |
| `MUX` | job | video gốc, mọi WAV đã đọc, vị trí từng câu | `dubbed.mp4` |

Dịch chạy ở máy điều phối, vì khóa LLM chỉ nằm ở đó.
