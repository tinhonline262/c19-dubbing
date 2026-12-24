# Vận hành: Nginx và Tailscale

Server hiện chạy ở bước V1: một máy điều phối sau Nginx. Bước V2, nhiều máy điều phối, làm ở Phase 6
([#186](https://github.com/tinhonline262/c19-dubbing/issues/186)). Đo kiểm của đồ án chạy trên 4 laptop trong mạng LAN, không qua Nginx, nên hệ thống phải luôn
chạy được khi không có Nginx.

Nginx làm một cổng vào duy nhất: kết thúc TLS cho web, giới hạn tần suất và chia tải. Máy điều
phối và máy xử lý không mở cổng ra Internet; chúng nối với cổng vào qua Tailscale.

## Sơ đồ

```mermaid
flowchart LR
    user["Trình duyệt; CLI từ Phase 4"] -->|"HTTPS 443, LDTP 9000"| nginx
    subgraph gateway["Cổng vào: server có IP công khai"]
        nginx["Nginx: rate limit, cân bằng tải"]
    end
    subgraph tailnet["Tailnet, mã hóa WireGuard"]
        c1["Máy điều phối 1"]
        c2["Máy điều phối 2 (từ V2)"]
        worker["Máy xử lý"]
        state[("PostgreSQL, kho S3 (từ V2)")]
    end
    nginx --> c1
    nginx -.-> c2
    worker -->|"gRPC 9090, LDTP 9000"| nginx
    c1 -.-> state
    c2 -.-> state
```

Máy xử lý gọi vào Nginx chứ không gọi thẳng máy điều phối, nên thêm máy điều phối không phải đổi
cấu hình máy xử lý. Đổi lại, video và tệp WAV đi vòng qua server.

## Hai bước

| Bước | Máy điều phối | Nginx làm | Phải đổi mã |
| --- | --- | --- | --- |
| V1: cổng vào | 1 | TLS cho web, rate limit, che cổng nội bộ | Không |
| V2: cân bằng tải | Từ 2 | Thêm chia tải và chuyển hướng khi một máy chết | Có |

Không thêm máy điều phối thứ hai trước khi xong phần "Điều kiện cho V2": mỗi máy đang giữ trạng
thái riêng trong H2 và trên đĩa, chia tải lúc đó sẽ làm mất job.

## Định tuyến

| Nginx nghe | Kiểu | Chuyển tới máy điều phối | Cách chia ở V2 |
| --- | --- | --- | --- |
| 443, công khai | `http`, TLS kết thúc ở Nginx | REST, SSE, HLS | `least_conn`; SSE tắt buffering |
| 9000, tailnet; công khai từ Phase 4 ([#159](https://github.com/tinhonline262/c19-dubbing/issues/159)) | `stream`, TLS đi thẳng tới ứng dụng | LDTP | `hash $remote_addr consistent` |
| 9090, chỉ tailnet | `stream`, TLS đi thẳng tới ứng dụng | gRPC | `least_conn` |

HTTP từ Nginx tới máy điều phối không cần TLS vì đường đó đã nằm trong WireGuard.

## Rate limit

| Đối tượng | Giá trị khởi đầu, theo cấu hình đang có | Chỉ thị |
| --- | --- | --- |
| Đăng nhập (`/api/v1/auth/`) | 10 lần mỗi phút mỗi IP, burst 5, quá thì 429 | `limit_req` |
| API khác | 30 yêu cầu mỗi giây mỗi IP, burst 120, quá thì 429 | `limit_req` |
| Kết nối LDTP đồng thời | 100 mỗi IP | `limit_conn` |
| Băng thông LDTP | Chưa đặt; chọn sau khi đo ở V1 | `proxy_upload_rate` |
| Thân yêu cầu HTTP | 9 MB, vì trình duyệt gửi video theo từng phần 8 MB | `client_max_body_size` |

- Module `stream` không giới hạn được số yêu cầu, chỉ số kết nối và băng thông mỗi kết nối.
- Giới hạn số job vẫn nằm trong ứng dụng (`c19.jobs`, trả 429).
- **IP thật:** đằng sau proxy Cloudflare phải dùng `set_real_ip_from` và
  `real_ip_header CF-Connecting-IP`, nếu không mọi người chung một hạn mức. Với LDTP, ứng dụng
  chỉ thấy IP của Nginx; cần IP thật thì bật `proxy_protocol` và giải mã nó ở máy chủ LDTP.
- Mọi giá trị nằm trong tệp cấu hình Nginx commit trong `deploy/`, không sửa tay trên server.

## Cân bằng tải

Nginx bản mã nguồn mở chỉ phát hiện máy chết khi có yêu cầu thất bại (`max_fails`,
`fail_timeout`); kiểm tra sức khỏe chủ động là tính năng của bản trả phí.

### Điều kiện cho V2

1. Chuyển H2 sang PostgreSQL bằng Flyway ([#109](https://github.com/tinhonline262/c19-dubbing/issues/109)).
2. Mượn việc bằng `SELECT ... FOR UPDATE SKIP LOCKED` ([#180](https://github.com/tinhonline262/c19-dubbing/issues/180)).
3. Mỗi job chỉ một máy điều phối được dịch và chuyển bước tại một thời điểm ([#180](https://github.com/tinhonline262/c19-dubbing/issues/180)).
4. Tiến độ SSE phát qua `LISTEN/NOTIFY` của PostgreSQL ([#183](https://github.com/tinhonline262/c19-dubbing/issues/183)).
5. Tệp đã xong và tệp đang tải dở nằm ở kho chung ([#181](https://github.com/tinhonline262/c19-dubbing/issues/181)). Chỉ dựa vào `hash` theo IP thì client đổi IP
   sẽ sang máy khác và phải tải lại từ đầu, trái tiêu chí F1.
6. Phiên đăng nhập nằm trong cơ sở dữ liệu ([#88](https://github.com/tinhonline262/c19-dubbing/issues/88)); mỗi máy xử lý có khóa riêng, máy điều phối nào cũng
   kiểm được ([#185](https://github.com/tinhonline262/c19-dubbing/issues/185)).
7. Việc chạy theo lịch, như sao lưu và xóa job cũ, chỉ một máy chạy ([#182](https://github.com/tinhonline262/c19-dubbing/issues/182)).

Nginx, PostgreSQL và kho S3 vẫn là điểm lỗi duy nhất.

## Tailscale

Mỗi máy mang một tag, chỉ mở đúng các đường sau, còn lại chặn:

| Từ | Tới | Cổng |
| --- | --- | --- |
| `tag:c19-gateway` | `tag:c19-coordinator` | REST, 9000, 9090 |
| `tag:c19-worker` | `tag:c19-gateway` | 9000, 9090 |
| `tag:c19-coordinator` | `tag:c19-state` | PostgreSQL, S3 |

- **Tailnet dùng chung:** nếu tailnet còn máy của việc khác, sửa ACL sẽ ảnh hưởng cả các máy đó.
  Nên dùng tailnet riêng cho C19.
- Cổng Docker gắn vào địa chỉ Tailscale của máy, không gắn `0.0.0.0` (Docker vượt qua ufw).
- Khóa gia nhập tailnet lấy từ biến môi trường, không commit.
- Kiểm `tailscale ping`: đi qua máy chuyển tiếp thì chậm hơn nối trực tiếp.
- Số liệu thử nghiệm của báo cáo đo trên LAN, không đo qua Tailscale.

## Tên miền

Proxy Cloudflare không chuyển cổng 9000, nên tên dùng cho LDTP phải để **DNS only**. Tên còn bật
proxy chỉ được một cấp dưới domain gốc, vì chứng chỉ miễn phí của Cloudflare không phủ hai cấp.

## Log tập trung: Loki và Grafana (Phase 5)

Làm ở [#165](https://github.com/tinhonline262/c19-dubbing/issues/165). Ứng dụng đã in JSON ra stdout khi `LOG_FORMAT=json`, nên thêm Loki không phải đổi mã.

- **Thu log:** Grafana Alloy đọc log của Docker rồi gửi tới Loki. Promtail đã ngừng hỗ trợ.
- **Nhãn:** chỉ `service`, `env`, `level`. `jobId`, `taskId`, `connId` để trong thân JSON, không làm
  nhãn, vì mỗi giá trị nhãn mới tạo một luồng log riêng trong Loki.
- **Truy vấn:** `{service="coordinator"} | json | mdc_jobId="..."`.
- Loki và Grafana chỉ nghe trên tailnet; đặt thời hạn lưu trong cấu hình.

## Tiêu chí

**V1**

- Đăng nhập quá ngưỡng nhận 429.
- Kết nối LDTP thứ 101 từ một IP bị từ chối.
- Không vào được cổng máy điều phối từ Internet hay từ máy không có tag.
- TN3 (50 client) chạy qua Nginx không lỗi giao thức.

**V2**

- Tắt một máy điều phối giữa chừng: job vẫn xong, không mất hay trùng đoạn; client nối lại được.
- Tiến độ SSE cập nhật trong 1 giây dù job do máy khác làm.
