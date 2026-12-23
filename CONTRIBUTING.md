# Tham gia phát triển

Viết mã trên máy của mình; không cần tài khoản trên server.

```bash
gh repo clone tinhonline262/c19-dubbing && cd c19-dubbing
git config core.hooksPath .githooks
git switch -c 035-utterance-timing origin/main   # số issue và tên thư mục spec
# ... viết plan.md, tasks.md rồi viết mã, xem mục Spec Kit ...
git push -u origin HEAD
gh pr create --fill
gh pr checks --watch
gh pr merge --squash --auto      # tự merge khi đủ kiểm tra và lượt duyệt
```

## Spec Kit cho mỗi issue

Mỗi issue có một spec đã duyệt ở `specs/NNN-ten/spec.md`, với `NNN` là số issue. Spec nói phải đạt điều gì;
người nhận viết cách làm.

1. Đọc `spec.md`. Chỗ nào chưa rõ thì hỏi trong issue; cần đổi spec thì sửa trong PR để owner duyệt.
2. Chỉ cho Spec Kit đúng thư mục: `export SPECIFY_FEATURE_DIRECTORY=specs/NNN-ten`.
3. Tạo `plan.md` và `tasks.md`. Dùng omp thì gõ `/speckit.plan`, `/speckit.tasks`, `/speckit.analyze`. Không
   dùng omp thì chạy `.specify/scripts/bash/setup-plan.sh` rồi điền, và tạo `tasks.md` theo
   `.specify/templates/tasks-template.md`.
4. Mở PR nháp để được góp ý, rồi mới viết mã (`/speckit.implement`).
5. `spec.md`, `plan.md`, `tasks.md` và mã nằm trong cùng một PR; mô tả ghi `Closes #` kèm số issue.

Việc mới chưa có issue: tạo issue trước, rồi viết spec bằng `/speckit.specify` với đúng số đó.

## Bảng việc

[C19 Kanban](https://github.com/users/tinhonline262/projects/5) là bảng riêng tư, owner mời thì mới xem được.

1. Nhận một thẻ ở cột **Sẵn sàng**: gán mình vào issue, kéo sang **Đang làm**.
2. Mở PR, ghi `Closes #số-issue` trong mô tả, kéo thẻ sang **Đang duyệt**.
3. PR merge thì issue tự đóng và thẻ tự sang **Xong**.

Issue của mỗi phase tạo khi tới phase đó, theo [docs/phases.md](docs/phases.md), và gắn milestone của phase.

## Đồ thị mã (graphify)

Mỗi máy cài một lần, sau đó hook trong `.githooks/` tự cập nhật đồ thị khi commit, merge, đổi nhánh.

```bash
uv tool install graphifyy==0.9.132
graphify install --platform agents    # thêm lệnh /graphify cho omp
graphify update .                     # dựng đồ thị lần đầu, không gọi LLM
```

`graphify-out/` là tệp sinh ra trên từng máy, không commit.

| Phần | Ai duyệt |
| --- | --- |
| Mã thường | Một người khác trong nhóm |
| `.github/`, `deploy/`, `*.proto`, `AGENTS.md` | Owner |

Mọi trao đổi trong PR phải bấm **Resolve** thì mới merge được.
