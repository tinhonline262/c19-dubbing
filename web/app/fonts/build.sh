#!/usr/bin/env bash
# Tạo lại inter.woff2 và inter-tight.woff2 từ bản gốc trong google/fonts. Cần curl và uv.
# Bản do Google Fonts phát đã bỏ ss01 và cv11, nên phải tự cắt.
set -euo pipefail
cd "$(dirname "$0")"

SOURCE=https://raw.githubusercontent.com/google/fonts/main/ofl
UNICODES='U+0020-007E,U+00A0-00FF,U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+2010-2015,U+2018-201E,U+2022,U+2026,U+2032-2033,U+20AB,U+20AC,U+2122,U+2190-2193,U+2212,U+2248,U+2260,U+2264-2265'
FEATURES='kern,mark,mkmk,ccmp,locl,calt,ss01,cv11,tnum'

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
run() { uv run --quiet --with 'fonttools[woff]' fonttools "$@"; }

build() { # tên tệp ra, đường dẫn nguồn, các trục giữ lại
  curl -sfL -o "$work/source.ttf" "$SOURCE/$2"
  run varLib.instancer "$work/source.ttf" "${@:3}" -o "$work/axes.ttf" -q
  run subset "$work/axes.ttf" --unicodes="$UNICODES" --layout-features="$FEATURES" --flavor=woff2 --output-file="$1"
}
build inter.woff2 'inter/Inter%5Bopsz%2Cwght%5D.ttf' opsz=14 wght=400:600
build inter-tight.woff2 'intertight/InterTight%5Bwght%5D.ttf' wght=600:700
