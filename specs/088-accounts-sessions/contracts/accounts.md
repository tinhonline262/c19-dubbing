# Tài khoản, vai trò và nhật ký thao tác, Phase 1

## Ai vào được

| Nguồn | Vai trò | Đổi ở đâu |
| --- | --- | --- |
| Biến `C19_ADMIN_EMAILS` | `ADMIN` | trên server; không có API hay nút nào đổi được |
| Bảng `invites` | `USER` | trang quản trị |
| Biến `C19_INVITED_EMAILS` | `USER` | chỉ nạp vào `invites` khi khởi động, để có người dùng trước khi có trang quản trị |

- Người dùng được nhận ra bằng `sub` của Google, không phải email. Email phải đã được Google xác minh.
- Mã tài khoản do hệ thống sinh, tách khỏi `sub`: xóa tài khoản thì chỉ cần xóa `sub`, email và tên, còn sổ credit và
  nhật ký không phải sửa dòng nào.
- Lời mời dùng một lần. Người khác lấy lại email đó sau này không vào được bằng lời mời cũ.
- Email lưu bằng chữ thường, so không phân biệt hoa thường.
- Chỉ có hai vai trò. Quản trị viên cũng là người dùng bình thường ở `/app/`.

## Trạng thái tài khoản

| Trạng thái | Nghĩa |
| --- | --- |
| `ACTIVE` | dùng bình thường |
| `DELETED` | người dùng đã tự xóa; `sub`, email và tên để trống, không mở lại được |
| `DISABLED` | mất mọi phiên ngay; đăng nhập lại thì về `/app/?error=disabled`. Dữ liệu giữ nguyên, job đang chạy vẫn chạy nốt |

Không khóa và không xóa được tài khoản `ADMIN`: muốn vậy thì bỏ email đó khỏi `C19_ADMIN_EMAILS` trước.

## Phiên

| Giới hạn | Giá trị đầu | Khóa cấu hình |
| --- | --- | --- |
| Phiên để yên | 7 ngày | `spring.session.timeout` |
| Khu quản trị để yên | 30 phút | `c19.admin.idle-timeout` |
| Khu quản trị, tính từ lúc đăng nhập | 8 giờ | `c19.admin.max-login-age` |

- Phiên lưu trong database, nên deploy không làm ai bị đăng xuất.
- Phiên chỉ giữ mã tài khoản và giờ đăng nhập; Phase 5 thêm một cờ cho biết đã qua xác minh 2 bước (#107). Không giữ token của Google, vì database được sao lưu sang máy khác.
- Vai trò và trạng thái tính lại ở mỗi yêu cầu, không giữ trong phiên: phiên sống qua khởi động lại, nên giữ vai trò
  cũ thì người vừa bị bỏ khỏi `C19_ADMIN_EMAILS` vẫn vào được khu quản trị.
- Khu quản trị để yên tính từ lần gọi API quản trị gần nhất. Trang quản trị không tự gọi lại theo chu kỳ, nếu không thì
  phiên không bao giờ hết hạn.
- Quá một trong hai mức của khu quản trị: API quản trị trả 401 `REAUTH_REQUIRED`, dashboard thường vẫn dùng được.

## Quản trị viên thấy gì

| Thấy | Không thấy |
| --- | --- |
| Email, tên, trạng thái, số dư, lần đăng nhập gần nhất | Phiên, token |
| Mã job, trạng thái, dung lượng, độ dài, mã lỗi, mốc thời gian | Tên video, video, lời giảng, phụ đề, bản dịch |
| Đơn mua: gói, số tiền, trạng thái, mã giao dịch | Số thẻ: hệ thống không bao giờ nhận |

## Nhật ký thao tác

Mỗi thao tác ghi của quản trị viên có một dòng, nằm trong cùng giao dịch database với thao tác đó. Không có API
sửa hay xóa.

| `action` | Đối tượng |
| --- | --- |
| `INVITE_CREATED`, `INVITE_REMOVED` | lời mời |
| `ACCOUNT_DISABLED`, `ACCOUNT_ENABLED` | tài khoản |
| `CREDIT_ADJUSTED` | tài khoản, kèm số credit và lý do |
| `JOB_CANCELLED`, `JOB_RETRIED` | job |
| `ORDER_RECONCILED` | đơn mua |

Phase sau thêm: `SHARE_REVOKED` (#149), `SIGNUP_CHANGED` (#166), `YOUTUBE_LINK_APPROVED` (#178),
`WORKER_KEY_CREATED` và `WORKER_KEY_REVOKED` (#185).

Nhật ký chỉ ghi mã của đối tượng, không ghi email. Trang quản trị tra email lúc hiển thị, nên người đã xóa tài khoản
hiện là "Đã xóa".

## Xóa tài khoản

Xóa mọi job cùng tệp, lời mời, phiên, `sub`, email và tên; tài khoản chuyển sang `DELETED`. Bút toán credit, đơn mua và
nhật ký giữ nguyên vì chỉ mang mã tài khoản, và sổ phải khớp. Bản sao lưu cũ tự hết sau 7 ngày.

## Dữ liệu

| Bảng | Cột |
| --- | --- |
| `accounts` | `id` (sinh ngẫu nhiên), `google_sub` (duy nhất), `email`, `name`, `status`, `created_at`, `last_login_at` |
| `invites` | `id`, `email` (duy nhất), `invited_by`, `created_at`, `accepted_at` |
| `audit_entries` | `id`, `admin_id`, `action`, `target_type`, `target_id`, `detail`, `created_at` |
| `spring_session`, `spring_session_attributes` | theo lược đồ của Spring Session; cột nhị phân dùng kiểu `bytea` |

Vai trò không nằm trong bảng nào.
