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
5. Xong, bị chặn hay thất bại ở task nào thì ghi nhật ký AI ngay task đó, theo mục dưới.
6. `spec.md`, `plan.md`, `tasks.md`, `ai-log.jsonl` và mã nằm trong cùng một PR; mô tả ghi `Closes #` kèm số
   issue.

Việc mới chưa có issue: tạo issue trước, rồi viết spec bằng `/speckit.specify` với đúng số đó.

## Nhật ký AI

Báo cáo của đề tài lấy từ nhật ký này, nên mỗi task có đúng một dòng log lúc làm xong:

```bash
python .specify/scripts/ai_log.py append --spec specs/035-utterance-timing --phase us1 --task T003 \
  --action "Viết SlotPolicy, 3 ca thử chuyển từ TypeScript đạt" --status done \
  --files core/src/main/java/vn/c19/core/SlotPolicy.java --model <tên mô hình>
python .specify/scripts/ai_log.py check     # CI chạy đúng lệnh này
python .specify/scripts/ai_log.py export    # xem thử Excel ở logs/, git bỏ qua thư mục này
```

- Người chạy ghi bằng tên tài khoản GitHub, lấy từ `github.user`, rồi email noreply của GitHub trong cấu hình
  git, rồi `gh`. Script báo chưa biết tài khoản thì chạy một lần:
  `git config --global github.user <tên-tài-khoản>`.
- Tự làm không dùng AI thì vẫn ghi, để trống `--model`.
- **Người duyệt PR:** dùng **Suggest changes** trên `ai-log.jsonl` để đổi `"review": "pending"` thành
  `"approved"` hoặc `"changes_requested"`. Tác giả bấm **Commit suggestion**, rồi người duyệt mới bấm Approve;
  tự push thì lượt duyệt của mình không được tính.
- Sau mỗi lần merge, CI dựng lại bảng Excel:
  [ai-activity-log.xlsx](https://github.com/tinhonline262/c19-dubbing/raw/ai-log/logs/ai-activity-log.xlsx).
  Trang "Theo người" cho biết mỗi người đã làm task nào ở spec nào; lọc tên ở trang "Nhật ký" để xem từng việc.

## Bảng việc

[C19: tiến độ và thứ tự làm](https://github.com/users/tinhonline262/projects/5) là project riêng tư, owner mời thì mới
xem được. Issue của mọi phase đã có sẵn, đánh số ở trường **Thứ tự**; cách xếp ở [docs/phases.md](docs/phases.md).

1. Mở view **Làm được ngay**, lấy issue có số thứ tự nhỏ nhất mình làm được. View này tự bỏ issue còn bị chặn và issue đã
   có người nhận.
2. Gán mình vào issue, đổi trạng thái sang **Đang làm**. Mỗi người làm một issue một lúc.
3. Mở PR, ghi `Closes #số-issue` trong mô tả, đổi trạng thái sang **Đang duyệt**.
4. PR merge thì issue tự đóng, tự sang **Xong**, và các issue chờ nó tự hiện ở **Làm được ngay**.

Issue `owner-only` được gán sẵn cho owner; issue khác chỉ bắt đầu làm khi đã được gán cho mình. Tạo issue mới thì gắn
milestone, điền **Thứ tự**, **Ngày công**, và khai issue nó phải chờ ở mục **Relationships**.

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
