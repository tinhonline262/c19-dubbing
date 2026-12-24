# Làm một issue bằng Spec Kit

Mọi issue đã có `spec.md` do owner duyệt, nên bỏ qua `/speckit.specify`. Ví dụ với issue 35:

```bash
git switch -c 035-utterance-timing origin/main
export SPECIFY_FEATURE_DIRECTORY=specs/035-utterance-timing   # thiếu dòng này thì Spec Kit tự đánh số khác
omp
```

Trong omp, chạy lần lượt:

| Lệnh | Ra gì | Trước khi đi tiếp |
| --- | --- | --- |
| `/speckit.clarify` | câu hỏi về chỗ mơ hồ | Bỏ qua nếu spec đã rõ. Muốn đổi spec thì hỏi trong issue |
| `/speckit.plan` | `plan.md` | Đọc lại; so với [design.md](design.md), [architecture.md](architecture.md) và hợp đồng mà issue dẫn tới |
| `/speckit.tasks` | `tasks.md` | Mỗi task làm và kiểm được riêng |
| `/speckit.analyze` | chỗ lệch giữa ba tệp | Sửa hết rồi mở PR nháp |
| `/speckit.implement` | mã và ca thử | Ghi nhật ký ngay sau mỗi task |

Không dùng omp thì chạy `.specify/scripts/bash/setup-plan.sh` và tạo `tasks.md` theo mẫu trong
`.specify/templates/`. Nhật ký, cách mở PR và người duyệt: [CONTRIBUTING.md](../CONTRIBUTING.md).

Việc chưa có issue: tạo issue trước, đặt thư mục theo số issue, rồi chạy `/speckit.specify`.

Hiến pháp dự án nằm ở [constitution.md](../.specify/memory/constitution.md). Sửa bằng PR, không chạy lại
`/speckit.constitution`: lệnh đó viết đè cả tệp.
