# Chỉ include trong server của production, trước c19-common.inc. Bỏ khi trang web thật ra mắt (P4).

# Trang chủ luôn là trang chờ
location = / {
    root /var/www/c19;
    try_files /coming-soon.html =503;
}

# Ứng dụng không chạy: trả trang chờ với 503. Cloudflare thay mọi 502, 504 bằng trang lỗi của nó.
error_page 502 504 =503 /coming-soon.html;
location = /coming-soon.html {
    internal;
    root /var/www/c19;
}
