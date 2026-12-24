# Credit và thanh toán

Phase 1B không thu tiền thật: phần Paddle chỉ chạy ở sandbox, với thẻ giả. Phase 5 dùng lại đúng phần này với tài
khoản Paddle thật. Chọn Paddle vì nhận người bán ở Việt Nam và tự lo thuế, hóa đơn; Stripe thì không nhận.

## Credit

- 1 credit là 1 phút video, làm tròn lên, ít nhất 1. Credit là số nguyên.
- **Trừ** khi biết độ dài thật, tức lúc job chuyển từ `SPLITTING` sang `TRANSCRIBING`. Không đủ thì job vào `FAILED`
  với mã `INSUFFICIENT_CREDIT` và không trừ gì.
- **Hoàn** đúng số đã trừ khi job vào `FAILED`, hoặc bị xóa hay hết hạn lưu mà chưa `DONE`.
- Job đã qua bước trừ trước khi có sổ credit thì không trừ và cũng không hoàn.
- Job ở `DEGRADED` chưa hoàn, vì còn bấm dịch lại được. Dịch lại không trừ thêm.
- Job ở `REVISING` (Phase 3) tính như `DONE`: bị xóa, bị hủy hay hỏng lúc đang sửa lời thì không hoàn.
- Bản giọng khác (Phase 3, #145) không qua khâu tách, nên trừ ngay lúc tạo job, cùng khóa `charge:{jobId}`. Không đủ
  thì trả 402 và không tạo job.
- Độ dài do trình duyệt gửi lên chỉ dùng để báo sớm, không dùng để trừ.

**Cách nói về credit trên web.** Paddle chỉ cho bán gói credit trả trước khi đủ bốn điều dưới đây, theo mục 9.2 và
11.1(xix) của [điều khoản Paddle](https://www.paddle.com/legal/terms), đọc ngày 24/12/2026:

- ghi bằng đơn vị của sản phẩm: "300 credit, tức 300 phút video"; không ghi credit đáng giá bao nhiêu tiền;
- không đổi credit ra tiền; muốn trả lại thì hoàn tiền qua Paddle;
- không chuyển credit giữa hai tài khoản, và chỉ dùng cho C19;
- trang bán ghi rõ gói gồm gì, hạn dùng, dùng hết thì sao, hoàn tiền thế nào.

## Bút toán

Số dư là tổng mọi bút toán của tài khoản. Bút toán chỉ được thêm, không sửa, không xóa.

| `kind` | Dấu | Khi nào | `idempotency_key` |
| --- | --- | --- | --- |
| `GRANT` | + | tặng một lần cho mỗi tài khoản, kể cả tài khoản có trước khi có sổ credit | `welcome:{accountId}` |
| `CHARGE` | − | trừ cho job | `charge:{jobId}` |
| `REFUND` | + | hoàn vì job không xong | `refund:{jobId}` |
| `ADJUST` | + hoặc − | quản trị viên chỉnh, bắt buộc có lý do | `adjust:{header Idempotency-Key}` |
| `PURCHASE` | + | đơn mua đã thanh toán | `purchase:{orderId}` |
| `REVERSAL` | − | Paddle đã hoàn tiền | `reversal:{adjustmentId}` |
| `REVERSAL` | − | đơn sandbox còn `PAID` lúc mở bán thật (Phase 5): trừ số credit đã cộng, bớt phần đã bị trừ trước đó | `reversal:sandbox:{orderId}` |

- `idempotency_key` là duy nhất trong database: cùng một việc tới hai lần chỉ ghi một dòng.
- `CHARGE` và `ADJUST` không được làm số dư âm. Chỉ `REVERSAL` được, vì credit có thể đã dùng rồi.
- Mỗi lần ghi phải khóa dòng tài khoản (`select id from accounts where id = ? for update`) trước khi tính số dư, trong
  cùng một giao dịch. Thử ngày 24/12/2026, 50 lần cùng trừ 5 credit từ số dư 20: không khóa thì số dư về −70 trên H2 và
  −55 trên PostgreSQL; có khóa thì đúng 4 lần được trừ.

## Đơn mua

| Từ | Sang | Khi nào |
| --- | --- | --- |
| `PENDING` | `PAID` | Paddle báo giao dịch đã `completed`; ghi `PURCHASE` trong cùng giao dịch database |
| `PENDING` | `EXPIRED` | quá 24 giờ mà Paddle chưa ghi nhận thanh toán |
| `EXPIRED` | `PAID` | khách trả tiền ở tab cũ sau 24 giờ: vẫn nhận và vẫn cộng credit |
| `PAID` | `REFUNDED` | Paddle đã hoàn toàn bộ; ghi `REVERSAL` |

- Hoàn một phần thì đơn vẫn `PAID` và ghi `REVERSAL` theo tỷ lệ tiền đã hoàn trên tổng tiền đã trả, làm tròn xuống.
- Giá và số credit chép vào đơn lúc tạo, nên đổi cấu hình không ảnh hưởng đơn cũ.
- Máy chủ tạo giao dịch bằng `POST /transactions` của Paddle: một món, đơn giá ghi thẳng trong lời gọi, số lượng cố định
  là 1, `custom_data.order_id` là mã đơn. Giá vì vậy chỉ nằm ở cấu hình của C19 và trình duyệt không đổi được.
- **Không so tổng tiền khách trả với giá niêm yết:** Paddle cộng thuế theo nước của khách. Chỉ kiểm mã giao dịch trùng
  `gateway_ref` và đơn giá trong sự kiện trùng đơn giá của đơn.

## Sự kiện của Paddle

| Sự kiện | Tác dụng |
| --- | --- |
| `transaction.completed` | đơn có `gateway_ref` đó sang `PAID` |
| `adjustment.created`, `adjustment.updated` | `action` là `refund` và `status` là `approved`: ghi `REVERSAL` |
| loại khác | trả 200, bỏ qua |

- Chữ ký nằm ở header `Paddle-Signature: ts=<giây>;h1=<hex>`: HMAC-SHA256 của `<ts>:<thân thô>` với khóa của địa chỉ
  nhận. Khi đang đổi khóa thì có nhiều `h1`, đúng một cái là đủ. Lệch giờ quá 5 phút thì từ chối.
- Phải trả lời trong 5 giây. Sandbox gửi lại 3 lần trong khoảng 2 phút; tài khoản thật gửi tới 60 lần trong khoảng 2 ngày.
- Sự kiện có thể tới hai lần, tới trễ hoặc không theo thứ tự.
- Sự kiện của đơn không có trong database: ghi log rồi trả 200, vì staging và production dùng chung một tài khoản sandbox.
- Mỗi 10 phút hỏi lại `GET /transactions/{id}` các đơn `PENDING` quá 15 phút có `mode` trùng chế độ đang chạy, để không mất
  đơn khi webhook hỏng.

## Chế độ thanh toán

| `C19_PAYMENT_MODE` | Nghĩa |
| --- | --- |
| `disabled` | mặc định; không có nút mua, `POST /orders` trả 503 `PAYMENT_UNAVAILABLE` |
| `sandbox` | gọi `https://sandbox-api.paddle.com`; khóa API phải chứa `_sdbx`, mã phía trình duyệt phải bắt đầu bằng `test_`; giao diện luôn ghi "Chế độ thử, không trừ tiền thật" |

Giá trị khác, kể cả `live`, thì ứng dụng từ chối khởi động cho tới Phase 5. Thẻ thử là công khai, nên ở production chỉ
quản trị viên mua được (`sandbox-buyers: admins`); nếu không, ai cũng tự lấy được credit miễn phí. Luật này kiểm ở máy chủ,
trong `POST /orders`: ẩn nút mua là chưa đủ.

```yaml
c19:
  credits:
    per-minute: 1
    welcome: 60                 # owner chốt ngày 24/12/2026
  payment:
    mode: disabled
    sandbox-buyers: admins      # admins hoặc everyone
    paddle:
      api-key: ${C19_PADDLE_API_KEY:}
      client-token: ${C19_PADDLE_CLIENT_TOKEN:}
      webhook-secret: ${C19_PADDLE_WEBHOOK_SECRET:}
      product-id: ${C19_PADDLE_PRODUCT_ID:}
    packs:                      # owner chốt ngày 24/12/2026
      - {id: small, credits: 300, amount-cents: 1900, currency: USD}
      - {id: large, credits: 1000, amount-cents: 4900, currency: USD}
    plans: []                   # gói tháng, thêm ở Phase 5; cùng bốn trường như trên
```

## Dữ liệu

| Bảng | Cột |
| --- | --- |
| `credit_entries` | `id`, `account_id`, `kind`, `amount`, `job_id`, `order_id`, `reason`, `idempotency_key` (duy nhất), `created_at` |
| `orders` | `id`, `account_id`, `mode` (`sandbox` hoặc `live`, ghi lúc tạo), `pack_id`, `credits`, `amount_cents`, `currency`, `paid_total`, `paid_currency`, `status`, `gateway_ref`, `warning`, `created_at`, `updated_at` |

Tiền là số nguyên tính bằng đơn vị nhỏ nhất của loại tiền, luôn kèm loại tiền.

## Thêm ở Phase 5

Chỉ thêm loại bút toán mới; bút toán cũ và cách tính số dư không đổi.

| `kind` | Dấu | Khi nào | `idempotency_key` |
| --- | --- | --- | --- |
| `PLAN_GRANT` | + | một kỳ của gói tháng đã trả tiền | `plan:{transactionId}` |
| `EXPIRE` | − | hết kỳ, phần credit của gói chưa dùng; tính một lần lúc đóng kỳ | `expire:{planGrantId}` |
| `DISPUTE` | − hoặc + | khách khiếu nại với ngân hàng, hoặc khiếu nại đó bị đảo lại | `dispute:{adjustmentId}` |

| Sự kiện | Tác dụng |
| --- | --- |
| `transaction.completed` có `subscription_id`, `origin` là `api`, `web` hoặc `subscription_recurring` | ghi `PLAN_GRANT` cho kỳ trong `billing_period` |
| `subscription.updated`, `subscription.past_due`, `subscription.canceled` | cập nhật bảng `subscriptions` |
| `adjustment` có `action` là một trong bốn loại `chargeback…` | tính lại số credit phải trừ của đơn, ghi `DISPUTE` bằng phần chênh |

**Khiếu nại.** Cảnh báo sớm (`chargeback_warning`) cũng hoàn tiền cho khách, và một đơn có thể vừa có cảnh báo vừa có khiếu nại.
Vì vậy không cộng trừ theo từng sự kiện: sau mỗi sự kiện, xem đơn còn khiếu nại nào chưa bị đảo. Còn thì đơn phải bị trừ
hết phần chưa hoàn; hết thì trả lại. Tổng credit bị trừ của một đơn, cả `REVERSAL` lẫn `DISPUTE`, không bao giờ vượt số
credit đơn đó đã cộng.

**Đổi gói.** Máy chủ gọi `PATCH /subscriptions/{id}` với `proration_billing_mode` là `do_not_bill`: không thu gì ngay, gói mới
tính từ lần gia hạn kế tiếp. Số credit của kỳ nằm trong `custom_data.credits` của
giá ghi thẳng, và `PLAN_GRANT` đọc từ đó, không theo gói đang ghi ở database. Đổi
gói trong trang khách hàng của Paddle thì không dùng: tính năng đó còn phải xin phép dùng thử (kiểm ngày 24/12/2026).

**Mã khách.** Bảng `payment_customers` gồm `account_id`, `mode`, `gateway_customer_ref`: lưu mã `ctm_…` có trong
`transaction.completed`, gửi kèm ở giao dịch sau để một người chỉ có một khách bên Paddle. Chỉ gửi mã có `mode` trùng chế độ
đang chạy, vì sandbox và tài khoản thật có hai bộ mã khác nhau.

**Quyền và sự kiện ở Paddle.** Khóa API có đúng sáu quyền: `transaction.read`, `transaction.write`, `adjustment.read` từ
Phase 1B; `subscription.read`, `subscription.write`, `customer_portal_session.write` thêm ở Phase 5. Địa chỉ nhận webhook có đúng
sáu sự kiện: `transaction.completed`, `adjustment.created`, `adjustment.updated`, và ba sự kiện `subscription.…` ở bảng trên.
