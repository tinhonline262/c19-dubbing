#!/usr/bin/env bash
# Đưa logs/ai-activity-log.xlsx lên nhánh ai-log. Không đổi gì thì không tạo commit.
set -euo pipefail

file=logs/ai-activity-log.xlsx
source_commit=$(git rev-parse --short HEAD)
work=$(mktemp -d)
trap 'git worktree remove --force "$work/tree" 2>/dev/null || true; rm -rf "$work"' EXIT

if git fetch -q --depth 1 origin ai-log 2>/dev/null; then
  git worktree add -q --detach "$work/tree" FETCH_HEAD
else
  git worktree add -q --detach "$work/tree"
  git -C "$work/tree" switch -q --orphan ai-log-new
fi
install -D -m 0644 "$file" "$work/tree/$file"

cd "$work/tree"
git add -f "$file"
if git diff --cached --quiet; then
  echo "Nhật ký không đổi"
  exit 0
fi
git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit -q -m "docs(ai-log): cập nhật theo $source_commit"
git push -q origin HEAD:refs/heads/ai-log
echo "Đã cập nhật $file trên nhánh ai-log"
