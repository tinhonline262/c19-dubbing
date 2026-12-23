#!/usr/bin/env bash
# Build web/ từ commit đang checkout rồi đưa lên Nginx của server này. Chạy bằng root.
set -euo pipefail

SITE_DIR=/var/www/c19
KEEP_RELEASES=3

cd "$(dirname "$0")/../.."
if [[ -n $(git status --porcelain -- web deploy/web) ]]; then
  echo "web/ hoặc deploy/web/ có thay đổi chưa commit" >&2
  exit 1
fi
git fetch -q origin main
if ! git merge-base --is-ancestor HEAD origin/main; then
  echo "Commit này chưa được merge vào main" >&2
  exit 1
fi

release="$SITE_DIR/releases/$(git rev-parse --short=12 HEAD)"
(cd web && npm ci --ignore-scripts --no-audit --no-fund && npm run build)
install -d "$release"
rsync -a --delete --chmod=D755,F644 web/out/ "$release/"

# Đổi symlink bằng một lệnh rename để không có lúc nào trang bị trống
ln -sfn "$release" "$SITE_DIR/web.next"
mv -T "$SITE_DIR/web.next" "$SITE_DIR/web"
touch "$release"

install -m 0644 deploy/web/nginx.inc /etc/nginx/c19-web.inc
nginx -t
systemctl reload nginx

find "$SITE_DIR/releases" -mindepth 1 -maxdepth 1 -printf '%T@ %p\n' \
  | sort -rn | tail -n +$((KEEP_RELEASES + 1)) | cut -d' ' -f2- | xargs -r rm -rf --
echo "Đang chạy: $release"
