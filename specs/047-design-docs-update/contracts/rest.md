# Hợp đồng REST, Phase 1

Tiền tố `/api/v1`. JSON dùng `lowerCamelCase`, thời gian theo ISO 8601 UTC. Chỉ thêm trường mới, không
đổi nghĩa trường cũ.

## Quy tắc chung

- Phiên nằm trong cookie `HttpOnly`. Chưa đăng nhập: 401 `UNAUTHENTICATED`, không chuyển hướng.
- Yêu cầu ghi (`POST`, `PATCH`, `DELETE`) gửi kèm header `X-XSRF-TOKEN` lấy từ cookie `XSRF-TOKEN`.
- Dữ liệu của người khác được trả lời y hệt dữ liệu không tồn tại: 404 `NOT_FOUND`.
- Lỗi luôn có dạng `{"error": "MÃ"}`; giao diện tự đổi mã thành câu tiếng Việt.

## Đăng nhập

| Lời gọi | Kết quả |
| --- | --- |
| `GET /auth/login/google` | chuyển sang Google |
| `GET /auth/callback/google` | đúng: về `/app/`; chưa được mời: về `/app/?error=not-invited` |
| `GET /auth/dev?user=a` | chỉ có ở chế độ `dev`: đăng nhập giả làm người `a` hoặc `b` |
| `POST /auth/logout` | 204, hủy phiên |
| `GET /me` | 200 `{"email": "...", "name": "..."}` |

## Tải lên

| Lời gọi | Kết quả |
| --- | --- |
| `POST /uploads` `{"fileName", "sizeBytes", "rightsConfirmed": true}` | 201 `{"id", "offset": 0, "chunkBytes": 8388608}` |
| `GET /uploads/{id}` | 200 `{"id", "offset", "sizeBytes"}` |
| `PATCH /uploads/{id}`, header `Upload-Offset`, thân là byte thô tối đa `chunkBytes` | 200 `{"offset"}`; sai vị trí: 409 `{"error": "OFFSET_MISMATCH", "offset"}` |
| `POST /uploads/{id}/complete` | 201 `{"jobId"}`; chưa đủ byte: 409 `UPLOAD_INCOMPLETE` |
| `DELETE /uploads/{id}` | 204 |

## Job

| Lời gọi | Kết quả |
| --- | --- |
| `GET /jobs` | 200 `{"jobs": [Job]}`, mới nhất trước |
| `GET /jobs/{id}` | 200 `Job` |
| `GET /jobs/{id}/events` | SSE, sự kiện `job` mang `Job`; đóng khi job tới trạng thái cuối |
| `DELETE /jobs/{id}` | 204, xóa hẳn |
| `POST /jobs/{id}/retry` | 202, chỉ khi `DEGRADED`; khác thì 409 `INVALID_STATE` |

```json
{
  "id": "0b6f...", "title": "Mạng máy tính, buổi 4", "state": "TRANSCRIBING",
  "sizeBytes": 94371840, "durationMs": 300000, "voiceId": "en-ljspeech",
  "createdAt": "2026-12-24T02:00:00Z", "expiresAt": "2026-12-31T02:00:00Z",
  "segmentCount": 10, "transcribedCount": 4, "synthesizedCount": 0,
  "failureCode": null, "files": []
}
```

`durationMs` và `segmentCount` là `null` cho tới khi tách xong.

## Kết quả

`GET /jobs/{id}/files/{name}` hỗ trợ `Range`. `name` chỉ nhận: `source` (video gốc), `dubbed.mp4`,
`subs.vi.srt`, `subs.en.srt`. Trường `files` của `Job` liệt kê tệp đang có.

## Mã lỗi

| HTTP | Mã | Khi nào |
| --- | --- | --- |
| 400 | `INVALID_REQUEST`, `RIGHTS_NOT_CONFIRMED` | thiếu hoặc sai trường; chưa xác nhận quyền dùng video |
| 401 | `UNAUTHENTICATED` | chưa đăng nhập hoặc phiên hết hạn |
| 403 | `CSRF_REJECTED` | thiếu hoặc sai mã chống giả mạo |
| 404 | `NOT_FOUND` | không có, hoặc của người khác |
| 409 | `OFFSET_MISMATCH`, `UPLOAD_INCOMPLETE`, `INVALID_STATE` | như trên |
| 413 | `FILE_TOO_LARGE` | quá giới hạn dung lượng |
| 429 | `TOO_MANY_JOBS`, `RATE_LIMITED` | quá số job chờ; gọi quá nhanh |
| 503 | `STORAGE_LOW`, `SERVICE_UNAVAILABLE` | đĩa sắp đầy; máy điều phối không chạy |

`failureCode` của job: `NOT_A_VIDEO`, `NO_AUDIO`, `TOO_LONG`, `TRANSLATION_FAILED`, `PROCESSING_FAILED`.
