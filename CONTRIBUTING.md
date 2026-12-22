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

| Phần | Ai duyệt |
| --- | --- |
| Mã thường | Một người khác trong nhóm |
| `.github/`, `deploy/`, `*.proto`, `AGENTS.md` | Owner |

Mọi trao đổi trong PR phải bấm **Resolve** thì mới merge được.
