# deploy

Dockerfile và Compose cho staging và production trên server.

| Tệp | Dùng cho |
| --- | --- |
| `coordinator.Dockerfile` | ảnh máy điều phối, kèm FFmpeg |
| `worker.Dockerfile` | ảnh máy xử lý |
| `compose.prod.yml` | SeaweedFS, máy điều phối, máy xử lý |

Compose cho 4 laptop chưa có trong thư mục này; bản nháp ở [docker.md](../docs/docker.md).

## Trang chờ

`coming-soon/` là trang tĩnh production hiện khi sản phẩm chưa ra mắt. Nó không đi theo workflow
`deploy`, phải cài tay trên server:

```bash
install -D -m 0644 deploy/coming-soon/index.html /var/www/c19/coming-soon.html
install -m 0644 deploy/coming-soon/nginx.inc /etc/nginx/c19-coming-soon.inc
nginx -t && systemctl reload nginx
```

Server production trong `c19.conf` cần dòng `include /etc/nginx/c19-coming-soon*.inc;` đặt trước
`c19-common.inc`. Khi trang web thật ra mắt ở P4, xóa `/etc/nginx/c19-coming-soon.inc` rồi reload.

## Luồng deploy

1. Merge vào `main`: workflow `deploy` build hai ảnh, gắn thẻ `sha-<commit>`, đưa lên staging.
2. Tag `vX.Y.Z`: đưa đúng ảnh của commit đó lên production. Chưa tạo tag trước khi qua cổng P4.
3. Máy điều phối không trả lời `/actuator/health` thì server tự quay về bản trước.

Workflow chỉ chạy khi biến repo `DEPLOY_ENABLED` là `true`.

## Biến môi trường

Giá trị nằm ở `/opt/c19/<môi trường>/.env` trên server, không commit: `IMAGE_PREFIX`, `IMAGE_TAG`
(do lệnh deploy đặt), `HTTP_PORT`, `LDTP_PORT`, `WORKERS`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`,
`JWT_SECRET`, `WORKER_TOKEN`, `LLM_API_KEY` (để trống được).

Compose đặt `LOG_FORMAT=json`; thêm `LOG_LEVEL` vào `.env` để đổi mức log. Docker giữ 5 tệp log,
mỗi tệp 10 MB.

## Lưu ý

- Server dùng bản chép ở `/opt/c19/<môi trường>/compose.yml`. Đổi `compose.prod.yml` trong repo
  **không** tự cập nhật bản đó: phải chạy lại `03-app.sh` của bộ khởi tạo với đường dẫn tệp mới.
- Cổng phải gắn `127.0.0.1`; Docker vượt qua ufw. CI kiểm việc này.
- Sửa thư mục này cần owner duyệt.

## Kiểm trước khi mở PR

```bash
docker build -f deploy/coordinator.Dockerfile -t c19-coordinator .
docker build -f deploy/worker.Dockerfile -t c19-worker .
```
