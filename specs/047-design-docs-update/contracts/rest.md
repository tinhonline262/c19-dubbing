# Hợp đồng REST

Tiền tố `/api/v1`. JSON dùng `lowerCamelCase`, thời gian theo ISO 8601 UTC. Chỉ thêm trường mới, không
đổi nghĩa trường cũ.

## Quy tắc chung

- Phiên nằm trong cookie `HttpOnly`. Chưa đăng nhập: 401 `UNAUTHENTICATED`, không chuyển hướng.
- Yêu cầu ghi (`POST`, `PATCH`, `DELETE`) gửi kèm header `X-XSRF-TOKEN` lấy từ cookie `XSRF-TOKEN`.
- Dữ liệu của người khác được trả lời y hệt dữ liệu không tồn tại: 404 `NOT_FOUND`.
- Người không phải quản trị viên gọi `/admin/…` cũng nhận đúng 404 `NOT_FOUND` đó.
- Lỗi luôn có dạng `{"error": "MÃ"}`; giao diện tự đổi mã thành câu tiếng Việt.
- Danh sách dài trả theo trang, mỗi trang tối đa 50 mục: gửi lại `nextCursor` ở tham số `cursor`; `null` là hết.
- Ba nhóm: **công khai** (`/status`, `/auth/login/…`, `/auth/callback/…`, `/payments/paddle/webhook`), **quản trị**
  (`/admin/…`), còn lại là **của người dùng**.

## Đăng nhập và tài khoản

| Lời gọi | Kết quả |
| --- | --- |
| `GET /auth/login/google?next=/app/` | chuyển sang Google; `next` chỉ nhận `/app/` và `/admin/`, giá trị khác coi như `/app/` |
| `GET /auth/callback/google` | đúng: về `next`; chưa được mời: về `/app/?error=not-invited`; bị khóa: về `/app/?error=disabled` |
| `GET /auth/dev?user=a` | chỉ có ở chế độ `dev`: đăng nhập giả làm người `a`, `b` hoặc `admin`, rồi về `/app/` |
| `POST /auth/logout` | 204, hủy phiên này |
| `POST /auth/logout-all` | 204, hủy mọi phiên của người gọi |
| `GET /me` | 200 `{"email": "...", "name": "...", "role": "USER", "creditBalance": 45}`; `role` là `USER` hoặc `ADMIN` |
| `DELETE /me` | 204, xóa tài khoản cùng mọi video; quản trị viên: 409 `INVALID_STATE` |

Chi tiết ở [`accounts.md`](../../../specs/088-accounts-sessions/contracts/accounts.md).

## Tải lên

| Lời gọi | Kết quả |
| --- | --- |
| `POST /uploads` `{"fileName", "sizeBytes", "durationMs", "rightsConfirmed": true}` | 201 `{"id", "offset": 0, "chunkBytes": 8388608}`; không đủ credit: 402 `INSUFFICIENT_CREDIT` |
| `GET /uploads/{id}` | 200 `{"id", "offset", "sizeBytes"}` |
| `PATCH /uploads/{id}`, header `Upload-Offset`, thân là byte thô tối đa `chunkBytes` | 200 `{"offset"}`; sai vị trí: 409 `{"error": "OFFSET_MISMATCH", "offset"}` |
| `POST /uploads/{id}/complete` | 201 `{"jobId"}`; chưa đủ byte: 409 `UPLOAD_INCOMPLETE` |
| `DELETE /uploads/{id}` | 204 |

`durationMs` do trình duyệt đọc, có thể bỏ trống; chỉ dùng để báo sớm khi không đủ credit.

## Job

| Lời gọi | Kết quả |
| --- | --- |
| `GET /jobs` | 200 `{"jobs": [Job]}`, mới nhất trước |
| `GET /jobs/{id}` | 200 `Job` |
| `GET /jobs/{id}/events` | SSE, sự kiện `job` mang `Job`; đóng khi job tới trạng thái cuối |
| `GET /jobs/{id}/utterances` | 200 `{"utterances": [Utterance]}`, header `Cache-Control: no-store` |
| `DELETE /jobs/{id}` | 204, xóa hẳn |
| `POST /jobs/{id}/retry` | 202, chỉ khi `DEGRADED`; khác thì 409 `INVALID_STATE` |

```json
{
  "id": "0b6f...", "title": "Mạng máy tính, buổi 4", "state": "TRANSCRIBING",
  "sizeBytes": 94371840, "durationMs": 300000, "voiceId": "en-ljspeech",
  "createdAt": "2026-12-24T02:00:00Z", "expiresAt": "2026-12-31T02:00:00Z",
  "segmentCount": 10, "transcribedCount": 4, "groupCount": null, "synthesizedCount": 0,
  "creditCost": 5, "failureCode": null, "files": []
}
```

`durationMs`, `segmentCount` và `creditCost` là `null` cho tới khi tách xong; `groupCount` là `null` cho tới khi chép lời xong.
`transcribedCount` đếm theo đoạn, `synthesizedCount` đếm theo nhóm đọc.

```json
{
  "id": "u12", "startMs": 41200, "endMs": 45900, "sourceText": "...", "targetText": "...",
  "dubStartMs": 41200, "dubEndMs": 46100, "speed": 1.12, "driftMs": 0
}
```

Câu chưa dịch hoặc chưa đọc thì các trường tương ứng là `null`.

## Kết quả

`GET /jobs/{id}/files/{name}` hỗ trợ `Range`. `name` chỉ nhận: `source` (video gốc), `dubbed.mp4`,
`subs.vi.srt`, `subs.en.srt`. Trường `files` của `Job` liệt kê tệp đang có.

## Credit và mua credit

| Lời gọi | Kết quả |
| --- | --- |
| `GET /credits?cursor=` | 200 `{"balance": 45, "entries": [Entry], "nextCursor"}`, mới nhất trước |
| `GET /credits/packs` | 200 `{"mode": "sandbox", "clientToken": "test_...", "packs": [{"id", "credits", "amountCents", "currency"}]}`; người gọi không mua được thì `packs` rỗng và không có `clientToken` |
| `POST /orders` `{"packId"}` | 201 `{"id", "status": "PENDING", "checkoutUrl"}`; đang tắt, người gọi không được mua, hoặc Paddle lỗi: 503 `PAYMENT_UNAVAILABLE`. `checkoutUrl` là trang Credit của C19 kèm `?_ptxn=<mã giao dịch>`; Paddle.js thấy tham số này thì tự mở khung thanh toán |
| `GET /orders?cursor=`, `GET /orders/{id}` | 200 `{"id", "status", "credits", "amountCents", "currency", "createdAt"}` |
| `POST /payments/paddle/webhook` | chỉ Paddle gọi: 200; sai chữ ký: 400 `INVALID_SIGNATURE` |

`Entry` là `{"id", "kind", "amount", "jobId", "jobTitle", "orderId", "reason", "createdAt"}`; job đã xóa thì `jobTitle`
là `null`. Luật credit, đơn mua và Paddle ở [`billing.md`](../../../specs/089-credit-ledger/contracts/billing.md).

## Quản trị

Chỉ vai trò `ADMIN`. Đăng nhập quá lâu: 401 `REAUTH_REQUIRED`. Mọi lời gọi ghi để lại một dòng nhật ký thao tác.

| Lời gọi | Kết quả |
| --- | --- |
| `GET /admin/audit?cursor=` | 200 `{"entries": [...], "nextCursor"}` |
| `GET /admin/accounts?query=&cursor=` | 200, mỗi mục có `id`, `email`, `name`, `role`, `status`, `creditBalance`, `jobCount`, `lastLoginAt` |
| `PATCH /admin/accounts/{id}` `{"status": "DISABLED"}` | 200; tài khoản quản trị viên: 409 `INVALID_STATE` |
| `GET /admin/invites`, `POST /admin/invites` `{"email"}` | 200; 201; đã mời hoặc đã có tài khoản: 409 `ALREADY_INVITED` |
| `DELETE /admin/invites/{id}` | 204, chỉ khi chưa được nhận; khác thì 409 `INVALID_STATE` |
| `GET /admin/accounts/{id}/credits?cursor=` | như `GET /credits` |
| `POST /admin/accounts/{id}/credits` `{"amount", "reason"}`, header `Idempotency-Key` | 201 `{"balance"}`; trừ quá số dư: 409 `INVALID_STATE` |
| `GET /admin/overview` | 200, số liệu lúc gọi: job theo trạng thái, việc chờ lâu nhất, đĩa trống, lần sao lưu gần nhất, chi phí dịch tháng này, phiên bản đang chạy |
| `GET /admin/jobs?state=&query=&cursor=` | 200, mỗi mục có `id`, `ownerEmail`, `state`, `sizeBytes`, `durationMs`, `failureCode`, `createdAt`, `updatedAt`; không có tên video |
| `POST /admin/jobs/{id}/cancel`, `POST /admin/jobs/{id}/retry` | 202; sai trạng thái: 409 `INVALID_STATE` |
| `GET /admin/workers` | 200, mỗi mục có `name`, `capabilities`, `cpuThreads`, `lastSeenAt`, `currentTaskKinds`, `completedCount` |
| `GET /admin/orders?status=&cursor=` | 200, đơn mua kèm `accountEmail`, `gatewayUrl`, `warning` |
| `POST /admin/orders/{id}/reconcile` | 200, đơn sau khi hỏi lại Paddle |

## Tình trạng hệ thống

`GET /status`, công khai: 200 `{"status": "UP"}` hoặc 503 `{"status": "DOWN"}`. Không nêu lý do.

## Mã lỗi

| HTTP | Mã | Khi nào |
| --- | --- | --- |
| 400 | `INVALID_REQUEST`, `RIGHTS_NOT_CONFIRMED`, `INVALID_SIGNATURE` | thiếu hoặc sai trường; chưa xác nhận quyền dùng video; webhook sai chữ ký |
| 401 | `UNAUTHENTICATED`, `REAUTH_REQUIRED` | chưa đăng nhập hoặc phiên hết hạn; khu quản trị cần đăng nhập lại |
| 402 | `INSUFFICIENT_CREDIT` | không đủ credit cho video này |
| 403 | `CSRF_REJECTED` | thiếu hoặc sai mã chống giả mạo |
| 404 | `NOT_FOUND` | không có, của người khác, hoặc không phải quản trị viên |
| 409 | `OFFSET_MISMATCH`, `UPLOAD_INCOMPLETE`, `INVALID_STATE`, `ALREADY_INVITED` | như trên |
| 413 | `FILE_TOO_LARGE` | quá giới hạn dung lượng |
| 429 | `TOO_MANY_JOBS`, `RATE_LIMITED` | quá số job chờ; gọi quá nhanh |
| 503 | `STORAGE_LOW`, `PAYMENT_UNAVAILABLE`, `SERVICE_UNAVAILABLE` | đĩa sắp đầy; không mua được lúc này; máy điều phối không chạy |

`failureCode` của job: `NOT_A_VIDEO`, `NO_AUDIO`, `TOO_LONG`, `TRANSLATION_FAILED`, `TRANSLATION_BUDGET`,
`INSUFFICIENT_CREDIT`, `CANCELLED`, `PROCESSING_FAILED`.

## Thêm ở phase sau

Các dòng dưới đây là hợp đồng dự kiến. Issue nào làm phần nào thì chốt lại phần đó trong PR của mình trước khi viết mã.

| Phase | Lời gọi | Kết quả | Issue |
| --- | --- | --- | --- |
| 2 | `GET /voices` | 200 `{"voices": [{"id", "name", "lang", "relativeCost"}], "defaultVoiceId"}` | #120 |
| 2 | `POST /uploads` thêm `voiceId` | bỏ trống thì dùng giọng mặc định; giọng lạ: 400 `INVALID_REQUEST` | #120 |
| 2 | `GET /jobs/{id}/timings` | 200 `{"timings": [{"stage", "segmentIndex", "groupIndex", "attempt", "workerName", "startedAt", "endedAt", "computeMs", "outcome"}]}`; giờ theo đồng hồ máy điều phối, `outcome` là `DONE`, `EXPIRED` hoặc `FAILED` | #119 |
| 3 | `PATCH /jobs/{id}/utterances` `{"edits": [{"id", "targetText"}]}`, tối đa 50 câu | 202, job sang `REVISING`; đang sửa dở: 409 `INVALID_STATE`. `Utterance` có thêm `machineText` (bản máy dịch) và `isEdited` | #139 |
| 3 | như trên, mỗi mục là `{"id", "sourceText"}` | 202, dịch lại câu đó rồi đọc lại | #148 |
| 3 | `POST /jobs/{id}/revoice` `{"voiceId"}` | 201 `{"jobId"}`, job mới dùng lại phần chép lời và bản dịch; không đủ credit: 402 `INSUFFICIENT_CREDIT` | #145 |
| 3 | `POST /uploads/{id}/complete` khi đã có bản xong của đúng tệp đó | 201 `{"jobId", "reused": true}`, không trừ credit | #150 |
| 3 | `POST /uploads` thêm `originalVolumePercent`, từ 0 tới 30 | giữ tiếng gốc nhỏ bên dưới | #146 |
| 3 | `GET /glossary`, `PUT /glossary` | 200 `{"terms": [{"source", "target"}]}`, tối đa 200 mục | #144 |
| 3 | `GET /jobs/{id}/hls/master.m3u8` và các tệp cùng thư mục | 200; chưa có đoạn nào phát được: 404 | #141 |
| 3 | `POST /jobs/{id}/shares` `{"allowDownload"}`, `GET /jobs/{id}/shares`, `DELETE /shares/{id}` | 201 `{"id", "url", "expiresAt"}`; 200; 204. `allowDownload` là `false` thì tệp chỉ trả dạng `inline`, còn `?download=1` trả 404 | #140 |
| 3 | `GET /shared/{token}`, `/shared/{token}/files/{name}`, `/shared/{token}/utterances` | công khai; hết hạn hoặc bị thu hồi: 404 | #140 |
| 3 | `POST /shared/{token}/reports` `{"reason", "contact"}` | công khai, 202 | #149 |
| 3 | `GET /admin/reports`, `POST /admin/shares/{id}/revoke` | 200; 204 | #149 |
| 4 | `GET /api-keys`, `POST /api-keys` `{"name"}`, `DELETE /api-keys/{id}` | 200; 201 kèm khóa, chỉ hiện một lần; 204 | #152 |
| 4 | `POST /jobs` `{"artifactId", "title", "voiceId", "rightsConfirmed"}` | 201 `{"jobId"}`, cho tệp đã gửi qua LDTP | #153 |
| 5 | `GET /subscription`, `POST /subscription` `{"planId"}`, `DELETE /subscription` | 200; 201 `{"checkoutUrl"}`; 202, hủy vào cuối kỳ | #108 |
| 5 | `PATCH /subscription` `{"planId"}` | 202, gói mới tính từ kỳ sau | #110 |
| 5 | `POST /billing/portal` | 201 `{"url"}` | #110 |
| 5 | `GET /me/consents`, `POST /me/consents` `{"kind", "documentVersion", "granted"}` | 200; 204. `kind` là `TERMS` hoặc `TRANSLATION_ABROAD`. Chưa đồng ý mà gọi `POST /uploads`: 403 `CONSENT_REQUIRED` | #163 |
| 5 | `POST /me/export`, `GET /me/export` | 202; 200 kèm liên kết tải khi xong | #171 |
| 5 | `GET /me/notifications`, `PUT /me/notifications` | 200 | #167 |
| 5 | `POST /notifications/unsubscribe` `{"token"}` | công khai, không đòi mã CSRF: 204; mã sai: 404 | #167 |
| 5 | mọi `/admin/…` khi phiên không qua xác minh 2 bước | 403 `MFA_REQUIRED` | #107 |
| 5 | `POST /uploads` thêm `audioSizeBytes`; `PATCH /uploads/{id}/audio`; `POST /uploads/{id}/audio/complete` | 201; 200 `{"offset"}`; 201 `{"jobId"}`, job chạy ngay khi hình còn đang gửi. `POST /uploads/{id}/complete` sau đó trả 200 với cùng `jobId`, hoặc 201 `{"jobId", "reused": true}` khi trùng bản đã xong. `Job` có thêm `sourceReady`; còn `false` thì mọi đường trả kết quả đều 409 `INVALID_STATE` | #201 |
| 5 | `POST /jobs/{id}/h264`, `POST /shared/{token}/h264` | 202, tạo bản cho máy không phát được HEVC, gọi lại không tạo thêm; hình vốn là H.264: 409 `INVALID_STATE`; xong thì có tệp `dubbed.h264.mp4` | #203 |
| 6 | `GET /jobs/{id}/files/dub.en.m4a`, `GET /shared/{token}/files/dub.en.m4a` | 200, riêng dải tiếng Anh, dài bằng video gốc | #174 |
| 6 | `GET /shared/{token}/hls/audio.m3u8` và các mảnh tiếng | công khai, cho video còn đang xử lý; chưa có đoạn nào: 404 | #174 |
| 6 | `PUT /jobs/{id}/youtube` `{"videoId"}`, `GET /admin/youtube-links`, `POST /admin/youtube-links/{id}/approve` | 202, chờ quản trị viên duyệt; 200; 204 | #178 |
| 6 | `GET /dubs?source=youtube&id={videoId}` | công khai: 200 `{"dubId", "durationMs", "audioUrl", "subtitles"}`, chỉ với video đã duyệt; khác thì 404. `audioUrl` trỏ tới `GET /dubs/{dubId}/audio`, cũng công khai và có `Range` | #178 |
| 6 | `GET /admin/worker-keys`, `POST /admin/worker-keys` `{"name"}`, `DELETE /admin/worker-keys/{id}` | 200; 201 kèm khóa, chỉ hiện một lần; 204 | #185 |

Mã lỗi job thêm sau: `VOICE_UNAVAILABLE` (Phase 2, #120), `SOURCE_MISSING` và `AUDIO_MISMATCH` (Phase 5, #201) và `WRONG_LANGUAGE`
(Phase 6, #188).

Yêu cầu dùng khóa API (Phase 4) gửi header `Authorization: Bearer <khóa>` và không cần mã CSRF. Khóa không gọi được nhóm
quản trị (404), và nhận 403 `KEY_NOT_ALLOWED` với `/api-keys`, `/auth/…`, `DELETE /me`, mua credit và gói tháng: lộ khóa thì
không mất tài khoản hay tiền.
