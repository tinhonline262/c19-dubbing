# deploy

Dockerfile và Compose cho staging và production trên server.

| Tệp | Dùng cho |
| --- | --- |
| `coordinator.Dockerfile` | ảnh máy điều phối; FFmpeg trong đó sẽ chuyển sang ảnh máy xử lý ở [#65](https://github.com/tinhonline262/c19-dubbing/issues/65) |
| `worker.Dockerfile` | ảnh máy xử lý |
| `compose.prod.yml` | SeaweedFS, máy điều phối, máy xử lý |
| `web/` | landing, demo và dashboard tĩnh sau Nginx |

Compose cho 4 laptop làm ở [#122](https://github.com/tinhonline262/c19-dubbing/issues/122); bản nháp ở [docker.md](../docs/docker.md).

## Trang web

Nginx phục vụ bản xuất tĩnh của `web/` ở `dubbing.tkerouters.tech`; chỉ `/api/` đi tới máy điều phối.
Phần này không đi theo workflow `deploy`. Sau khi merge vào `main`, chạy trên server bằng root:

```bash
git switch main && git pull
deploy/web/install.sh
```

Cần Node 22.18 trở lên. Mỗi bản nằm ở `/var/www/c19/releases/<commit>`, giữ ba bản gần nhất. Quay lui:

```bash
ln -sfn /var/www/c19/releases/<commit> /var/www/c19/web.next && mv -T /var/www/c19/web.next /var/www/c19/web
```

Server production trong `c19.conf` cần dòng `include /etc/nginx/c19-web*.inc;` đặt trước
`c19-common.inc`. Staging không có trang web, chỉ có API.

## Luồng deploy

1. Merge vào `main`: workflow `deploy` build hai ảnh, gắn thẻ `sha-<commit>`, đưa lên staging.
2. Tag `vX.Y.Z`: đưa đúng ảnh của commit đó lên production. Chưa tạo tag trước khi qua cổng Phase 1 ([#71](https://github.com/tinhonline262/c19-dubbing/issues/71)).
3. Máy điều phối không trả lời `/actuator/health` thì server tự quay về bản trước.

Workflow chỉ chạy khi biến repo `DEPLOY_ENABLED` là `true`.

## Biến môi trường

Giá trị nằm ở `/opt/c19/<môi trường>/.env` trên server, không commit: `IMAGE_PREFIX`, `IMAGE_TAG`
(do lệnh deploy đặt), `HTTP_PORT`, `LDTP_PORT`, `WORKERS`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`,
`WORKER_TOKEN`, `LLM_API_KEY` (để trống được). Compose còn đòi `JWT_SECRET` của thiết kế đăng nhập cũ; [#21](https://github.com/tinhonline262/c19-dubbing/issues/21) sẽ bỏ biến đó và
thêm khóa Google cùng danh sách người được mời.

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
