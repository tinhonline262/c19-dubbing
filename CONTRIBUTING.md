# Tham gia phát triển

Viết mã trên máy của mình; không cần tài khoản trên server.

```bash
gh repo clone tinhonline262/c19-dubbing && cd c19-dubbing
git config core.hooksPath .githooks
git switch -c feat/ten-viec
# ... viết mã ...
git push -u origin HEAD
gh pr create --fill
gh pr checks --watch
gh pr merge --squash --auto      # tự merge khi đủ kiểm tra và lượt duyệt
```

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
