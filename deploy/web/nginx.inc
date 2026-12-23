# Chỉ include trong server của production, trước c19-common.inc.
# Trang tĩnh phục vụ mọi đường, trừ /api/ (máy điều phối) và /actuator (luôn 404).

root /var/www/c19/web;
index index.html;

# Tên tệp chứa mã băm nên giữ được lâu
location ^~ /_next/static/ {
    expires 1y;
}

location ~ ^/(?!api/|actuator) {
    expires -1;
    try_files $uri $uri/ =404;
    error_page 404 /404.html;
}

# Máy điều phối không chạy: trả 503 dạng JSON. Cloudflare thay mọi 502, 504 bằng trang lỗi của nó.
error_page 502 504 =503 @unavailable;
location @unavailable {
    default_type application/json;
    return 503 '{"error":"SERVICE_UNAVAILABLE"}';
}
