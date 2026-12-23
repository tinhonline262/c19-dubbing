# Hợp đồng REST, Phase 1

Tiền tố `/api/v1`. JSON dùng `lowerCamelCase`, thời gian theo ISO 8601 UTC. Chỉ thêm trường mới, không
đổi nghĩa trường cũ.

## Quy tắc chung

- Phiên nằm trong cookie `HttpOnly`. Chưa đăng nhập: 401 `UNAUTHENTICATED`, không chuyển hướng.
- Yêu cầu ghi (`POST`, `PATCH`, `DELETE`) gửi kèm header `X-XSRF-TOKEN` lấy từ cookie `XSRF-TOKEN`.
- Dữ liệu của người khác được trả lời y hệt dữ liệu không tồn tại: 404 `NOT_FOUND`.
- Người không phải quản trị viên gọi `/admin/…` cũng nhận đúng 404 `NOT_FOUND` đó.
- Lỗi luôn có dạng `{"error": "MÃ"}`; giao diện tự đổi mã thành câu tiếng Việt.
- Danh sách dài trả theo trang, mỗi trang tối đa 50 mục: gửi lại `nextCursor` ở tham số `cursor`; `null` là hết.
- Ba nhóm: **công khai** (`/status`, `/auth/login/…`, `/auth/callback/…`, `/payments/stripe/webhook`), **quản trị**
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
  "segmentCount": 10, "transcribedCount": 4, "synthesizedCount": 0,
  "creditCost": 5, "failureCode": null, "files": []
}
```

`durationMs`, `segmentCount` và `creditCost` là `null` cho tới khi tách xong.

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
| `GET /credits/packs` | 200 `{"mode": "test", "packs": [{"id", "credits", "amountCents", "currency"}]}`; người gọi không mua được thì `packs` rỗng |
| `POST /orders` `{"packId"}` | 201 `{"id", "status": "PENDING", "checkoutUrl"}`; đang tắt hoặc cổng thanh toán lỗi: 503 `PAYMENT_UNAVAILABLE` |
| `GET /orders?cursor=`, `GET /orders/{id}` | 200 `{"id", "status", "credits", "amountCents", "currency", "createdAt"}` |
| `POST /payments/stripe/webhook` | chỉ Stripe gọi: 200; sai chữ ký: 400 `INVALID_SIGNATURE` |

`Entry` là `{"id", "kind", "amount", "jobId", "jobTitle", "orderId", "reason", "createdAt"}`; job đã xóa thì `jobTitle`
là `null`. Luật credit, đơn mua và Stripe ở [`billing.md`](../../../specs/089-credit-ledger/contracts/billing.md).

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
| `GET /admin/workers` | 200, mỗi mục có `name`, `capabilities`, `cpuThreads`, `lastSeenAt`, `currentTaskKind`, `completedCount` |
| `GET /admin/orders?status=&cursor=` | 200, đơn mua kèm `accountEmail`, `gatewayUrl`, `warning` |
| `POST /admin/orders/{id}/reconcile` | 200, đơn sau khi hỏi lại Stripe |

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
