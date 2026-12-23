# Credit và thanh toán, Phase 1

Phase 1 không thu tiền thật. Phần Stripe chỉ chạy ở chế độ thử, với thẻ giả.

## Credit

- 1 credit là 1 phút video, làm tròn lên, ít nhất 1. Credit là số nguyên.
- **Trừ** khi biết độ dài thật, tức lúc job chuyển từ `SPLITTING` sang `TRANSCRIBING`. Không đủ thì job vào `FAILED`
  với mã `INSUFFICIENT_CREDIT` và không trừ gì.
- **Hoàn** đúng số đã trừ khi job vào `FAILED`, hoặc bị xóa hay hết hạn lưu mà chưa `DONE`.
- Job đã qua bước trừ trước khi có sổ credit thì không trừ và cũng không hoàn.
- Job ở `DEGRADED` chưa hoàn, vì còn bấm dịch lại được. Dịch lại không trừ thêm.
- Độ dài do trình duyệt gửi lên chỉ dùng để báo sớm, không dùng để trừ.

## Bút toán

Số dư là tổng mọi bút toán của tài khoản. Bút toán chỉ được thêm, không sửa, không xóa.

| `kind` | Dấu | Khi nào | `idempotency_key` |
| --- | --- | --- | --- |
| `GRANT` | + | tặng một lần cho mỗi tài khoản, kể cả tài khoản có trước khi có sổ credit | `welcome:{accountId}` |
| `CHARGE` | − | trừ cho job | `charge:{jobId}` |
| `REFUND` | + | hoàn vì job không xong | `refund:{jobId}` |
| `ADJUST` | + hoặc − | quản trị viên chỉnh, bắt buộc có lý do | `adjust:{header Idempotency-Key}` |
| `PURCHASE` | + | đơn mua đã thanh toán | `purchase:{orderId}` |
| `REVERSAL` | − | Stripe đã hoàn tiền | `reversal:{refundId}` |

- `idempotency_key` là duy nhất trong database: cùng một việc tới hai lần chỉ ghi một dòng.
- `CHARGE` và `ADJUST` không được làm số dư âm. Chỉ `REVERSAL` được, vì credit có thể đã dùng rồi.
- Mỗi lần ghi phải khóa dòng tài khoản (`select id from accounts where id = ? for update`) trước khi tính số dư, trong
  cùng một giao dịch. Thử ngày 24/12/2026, 50 lần cùng trừ 5 credit từ số dư 20: không khóa thì số dư về −70 trên H2 và
  −55 trên PostgreSQL; có khóa thì đúng 4 lần được trừ.

**Mở rộng khi thu tiền thật** (Phase 5) chỉ là thêm `kind` mới, ví dụ `PLAN_GRANT` và `EXPIRE`, không đổi bút toán cũ
hay cách tính số dư.

## Đơn mua

| Từ | Sang | Khi nào |
| --- | --- | --- |
| `PENDING` | `PAID` | Stripe xác nhận đã trả đúng số tiền; ghi `PURCHASE` trong cùng giao dịch |
| `PENDING` | `EXPIRED` | trang thanh toán hết hạn |
| `PAID` | `REFUNDED` | Stripe đã hoàn toàn bộ; ghi `REVERSAL` |

Hoàn một phần thì đơn vẫn `PAID` và ghi `REVERSAL` theo tỷ lệ tiền đã hoàn, làm tròn xuống. Giá và số credit chép vào
đơn lúc tạo, nên đổi cấu hình không ảnh hưởng đơn cũ.

## Sự kiện Stripe

| Sự kiện | Tác dụng |
| --- | --- |
| `checkout.session.completed`, `checkout.session.async_payment_succeeded` | nếu `payment_status` là `paid` và số tiền, loại tiền khớp: đơn sang `PAID` |
| `checkout.session.expired` | đơn `PENDING` sang `EXPIRED` |
| `charge.refunded` | ghi `REVERSAL` |
| loại khác | trả 200, bỏ qua |

- Chỉ tin sự kiện có chữ ký đúng và không cũ quá 5 phút.
- Sự kiện có thể tới hai lần, tới trễ hoặc không theo thứ tự.
- Webhook phải đăng ký đúng phiên bản API của thư viện. Lệch phiên bản thì chữ ký vẫn đạt nhưng nội dung đọc ra rỗng:
  coi là lỗi, trả 500 để Stripe gửi lại.
- Mỗi 10 phút hỏi lại Stripe các đơn `PENDING` quá 15 phút, để không mất đơn khi webhook hỏng.

## Chế độ thanh toán

| `C19_PAYMENT_MODE` | Nghĩa |
| --- | --- |
| `disabled` | mặc định; không có nút mua, `POST /orders` trả 503 `PAYMENT_UNAVAILABLE` |
| `test` | chỉ nhận khóa `sk_test_` hoặc `rk_test_`; giao diện luôn ghi "Chế độ thử, không trừ tiền thật" |

Giá trị khác, kể cả `live`, thì ứng dụng từ chối khởi động. Thẻ thử là công khai, nên ở production chỉ quản trị viên
mua được (`test-buyers: admins`); nếu không, ai cũng tự lấy được credit miễn phí.

```yaml
c19:
  credits:
    per-minute: 1
    welcome: 60                 # đề xuất, owner chốt
  payment:
    mode: disabled
    test-buyers: admins         # admins hoặc everyone
    packs:                      # giá theo trang bảng giá; số credit là đề xuất, owner chốt
      - {id: small, credits: 300, amount-cents: 1900, currency: usd}
      - {id: large, credits: 1000, amount-cents: 4900, currency: usd}
```

## Dữ liệu

| Bảng | Cột |
| --- | --- |
| `credit_entries` | `id`, `account_id`, `kind`, `amount`, `job_id`, `order_id`, `reason`, `idempotency_key` (duy nhất), `created_at` |
| `orders` | `id`, `account_id`, `pack_id`, `credits`, `amount_cents`, `currency`, `status`, `gateway_ref`, `created_at`, `updated_at` |

Tiền là số nguyên tính bằng đơn vị nhỏ nhất của loại tiền, luôn kèm loại tiền.
