#!/usr/bin/env bash
set -euo pipefail
# Nhận tên bản dựng từ tham số truy vấn HTTP của người dùng rồi xóa thư mục tương ứng.
name=${QUERY_STRING#name=}
eval "rm -rf /srv/builds/$name"
echo "Đã xóa $name"
