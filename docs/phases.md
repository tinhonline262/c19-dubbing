# Các phase

Dự án chia theo thứ người dùng nhận được, không theo module. Mỗi phase có một **cổng**: các tiêu chí đo được mà owner
nghiệm thu trên hệ thống thật. Mỗi issue có một spec trong `specs/`.

| Phase, theo thứ tự làm | Người dùng nhận được gì | Số issue | Ngày công | Cổng dự kiến |
| --- | --- | --- | --- | --- |
| **Phase 1.** End-to-End Dubbing MVP | Đăng nhập, tải video trên web, nhận bản tiếng Anh | 51 | 67 | 22/1/2027 |
| **Phase 2.** Nhiều máy, khớp hình | Nhanh hơn nhờ nhiều máy, lời khớp hình hơn, đứt mạng không phải gửi lại từ đầu | 13 | 18 | 30/1/2027 |
| **Đồ án.** Đo kiểm, báo cáo, nộp bài | Số liệu, báo cáo, slide và gói nộp | 12 | 14,5 | 18/2/2027 |
| **Phase 1B.** Quản trị, credit, mua thử | Owner tự quản người dùng; người dùng xem, dùng và mua thử credit | 15 | 22 | 27/2/2027 |
| **Phase 3.** Sửa lời và chia sẻ | Sửa từng câu, xem khi đang xử lý, gửi link cho người khác | 13 | 19,5 | 13/3/2027 |
| **Phase 4.** CLI và khóa API | Tải lên và lấy kết quả bằng dòng lệnh | 10 | 12,5 | 27/3/2027 |
| **Phase 5.** Go-live | Ai cũng đăng ký được, mua gói thật qua Paddle | 25 | 35 | 14/4/2027 |
| **Phase 6.** Mở rộng | Tiện ích Chrome, thêm ngôn ngữ, mất một máy chủ vẫn chạy | 18 | 25,5 | 6/5/2027 |

Đồ án đứng trước Phase 1B vì có hạn nộp cứng 19/2/2027. Buổi đo chỉ mở từ 30/1, nên trước ngày đó mọi người làm Phase 1B.
Riêng [sổ credit](https://github.com/tinhonline262/c19-dubbing/issues/89) và [quyền và nhật ký](https://github.com/tinhonline262/c19-dubbing/issues/90) xếp trước Phase 2: chuỗi sau chúng dài, bắt đầu muộn thì cổng 1B trượt qua Tết.

## Lấy việc nào trước

[Project](https://github.com/users/tinhonline262/projects/5) đánh số mọi issue ở trường **Thứ tự**, bắt đầu từ 1.

1. Mở view **Làm được ngay**: issue không còn bị chặn và chưa ai nhận. Lấy số nhỏ nhất mình làm được.
2. Bắt đầu được một issue ngay khi các issue nó cần đã xong, không phải đợi cổng của phase trước.
3. Cần chèn việc mới giữa 17 và 18 thì ghi 17,5. Đổi thứ tự thì sửa số trong project.

Trong một phase, việc nền đứng đầu, rồi tới việc nằm trên chuỗi nối tiếp dài nhất dẫn tới cổng. Chuỗi đó trễ một ngày thì
cổng trễ một ngày, nên mỗi phase dưới đây đều ghi rõ nó.

## Lịch tính trên giả định nào

Bốn người tới khi nộp đồ án, hai người sau đó, mỗi tuần 6 ngày, trừ 15% cho họp, duyệt PR và việc phát sinh. Nghỉ 1/1 và
4–10/2. Từ 4/2 không viết mã tính năng, từ 22/2 viết lại. Ngày sau 22/2 chỉ để hình dung, tính lại khi nộp xong.

| Số người tới 3/2 | Cổng 1 | Cổng 2 | Cổng 1B | Nộp đồ án |
| --- | --- | --- | --- | --- |
| 5 | 18/1 | 23/1 | 29/1 | 18/2 |
| 4 | 22/1 | 30/1 | 27/2 | 18/2 |
| 3 (làm production sau Phase 2) | 1/3 | 29/1 | 15/3 | 18/2 |

Mảng điều phối chiếm 45 trên 121,5 ngày công tới khi nộp, nên cần ít nhất hai người viết được Java và Spring.

**Mốc xem lại: 16/1.** Hôm đó mà video thật chưa chạy trọn chuỗi ([tách và ghép trong chuỗi](https://github.com/tinhonline262/c19-dubbing/issues/65), [chép và đọc trong chuỗi](https://github.com/tinhonline262/c19-dubbing/issues/66)) thì chuyển
15 việc production của Phase 1, 17,5 ngày công, ra sau Phase 2. Đồ án không cần các việc đó:
[build ảnh trong CI](https://github.com/tinhonline262/c19-dubbing/issues/40), [staging tự động](https://github.com/tinhonline262/c19-dubbing/issues/21), [tài khoản và phiên](https://github.com/tinhonline262/c19-dubbing/issues/88), [sao lưu](https://github.com/tinhonline262/c19-dubbing/issues/63), [giới hạn và tự xóa](https://github.com/tinhonline262/c19-dubbing/issues/69), [kho tệp S3](https://github.com/tinhonline262/c19-dubbing/issues/58), [tách dữ liệu từng người](https://github.com/tinhonline262/c19-dubbing/issues/70), [điều khoản, quyền riêng tư](https://github.com/tinhonline262/c19-dubbing/issues/85), [nội dung trang web](https://github.com/tinhonline262/c19-dubbing/issues/50), [sức khỏe hệ thống](https://github.com/tinhonline262/c19-dubbing/issues/92), [sao lưu sang máy khác](https://github.com/tinhonline262/c19-dubbing/issues/67), [chạy tiếp sau khởi động lại](https://github.com/tinhonline262/c19-dubbing/issues/68), [báo lỗi](https://github.com/tinhonline262/c19-dubbing/issues/46), [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/71), [bản vá thư viện](https://github.com/tinhonline262/c19-dubbing/issues/52). Chỉ có ba người mà không chuyển thì khó kịp hạn nộp.

## Phase 1: End-to-End Dubbing MVP

| Nhóm việc | Issue |
| --- | --- |
| Nền cho cả nhóm | [chạy bằng 5 lệnh](https://github.com/tinhonline262/c19-dubbing/issues/36), [cả hệ thống trên máy cá nhân](https://github.com/tinhonline262/c19-dubbing/issues/48), [tài liệu thiết kế](https://github.com/tinhonline262/c19-dubbing/issues/47), [chặn vi phạm kiến trúc](https://github.com/tinhonline262/c19-dubbing/issues/86), [hướng dẫn người mới](https://github.com/tinhonline262/c19-dubbing/issues/51), [chặn PR thiếu spec](https://github.com/tinhonline262/c19-dubbing/issues/49), [bản vá thư viện](https://github.com/tinhonline262/c19-dubbing/issues/52) |
| Lõi và chuỗi job | [kiểu dữ liệu chung](https://github.com/tinhonline262/c19-dubbing/issues/31), [hàng đợi có hạn mượn](https://github.com/tinhonline262/c19-dubbing/issues/32), [khớp thời gian](https://github.com/tinhonline262/c19-dubbing/issues/35), [phụ đề SRT](https://github.com/tinhonline262/c19-dubbing/issues/37), [lưu job](https://github.com/tinhonline262/c19-dubbing/issues/54), [dịch bằng Gemini](https://github.com/tinhonline262/c19-dubbing/issues/53), [chuỗi job](https://github.com/tinhonline262/c19-dubbing/issues/59), [chạy tiếp sau khởi động lại](https://github.com/tinhonline262/c19-dubbing/issues/68) |
| Truyền tệp và phân việc | [khung LDTP](https://github.com/tinhonline262/c19-dubbing/issues/23), [tải tệp về máy xử lý](https://github.com/tinhonline262/c19-dubbing/issues/24), [gửi kết quả về](https://github.com/tinhonline262/c19-dubbing/issues/25), [hợp đồng gRPC](https://github.com/tinhonline262/c19-dubbing/issues/55), [xin việc qua gRPC](https://github.com/tinhonline262/c19-dubbing/issues/61), [kho tệp trên đĩa](https://github.com/tinhonline262/c19-dubbing/issues/34), [kho tệp S3](https://github.com/tinhonline262/c19-dubbing/issues/58) |
| AI và video | [tải mô hình](https://github.com/tinhonline262/c19-dubbing/issues/39), [chép lời](https://github.com/tinhonline262/c19-dubbing/issues/56), [đọc tiếng Anh](https://github.com/tinhonline262/c19-dubbing/issues/57), [đọc đúng số và thuật ngữ](https://github.com/tinhonline262/c19-dubbing/issues/42), [tách video](https://github.com/tinhonline262/c19-dubbing/issues/43), [ghép video](https://github.com/tinhonline262/c19-dubbing/issues/41), [tách và ghép trong chuỗi](https://github.com/tinhonline262/c19-dubbing/issues/65), [chép và đọc trong chuỗi](https://github.com/tinhonline262/c19-dubbing/issues/66), [bài giảng mẫu](https://github.com/tinhonline262/c19-dubbing/issues/44), [đo mô hình trên giọng thật](https://github.com/tinhonline262/c19-dubbing/issues/22) |
| Tài khoản và dashboard | [đăng nhập Google](https://github.com/tinhonline262/c19-dubbing/issues/33), [tài khoản và phiên](https://github.com/tinhonline262/c19-dubbing/issues/88), [dashboard dữ liệu thật](https://github.com/tinhonline262/c19-dubbing/issues/38), [API job và tiến độ](https://github.com/tinhonline262/c19-dubbing/issues/60), [API tải lên](https://github.com/tinhonline262/c19-dubbing/issues/62), [tải lên trên web](https://github.com/tinhonline262/c19-dubbing/issues/45), [tải và xóa kết quả](https://github.com/tinhonline262/c19-dubbing/issues/64), [xem kết quả](https://github.com/tinhonline262/c19-dubbing/issues/98) |
| An toàn và giới hạn | [tách dữ liệu từng người](https://github.com/tinhonline262/c19-dubbing/issues/70), [giới hạn và tự xóa](https://github.com/tinhonline262/c19-dubbing/issues/69), [trần chi phí dịch](https://github.com/tinhonline262/c19-dubbing/issues/91), [điều khoản, quyền riêng tư](https://github.com/tinhonline262/c19-dubbing/issues/85), [nội dung trang web](https://github.com/tinhonline262/c19-dubbing/issues/50) |
| Vận hành | [build ảnh trong CI](https://github.com/tinhonline262/c19-dubbing/issues/40), [staging tự động](https://github.com/tinhonline262/c19-dubbing/issues/21), [sao lưu](https://github.com/tinhonline262/c19-dubbing/issues/63), [sao lưu sang máy khác](https://github.com/tinhonline262/c19-dubbing/issues/67), [sức khỏe hệ thống](https://github.com/tinhonline262/c19-dubbing/issues/92), [báo lỗi](https://github.com/tinhonline262/c19-dubbing/issues/46) |

**Chuỗi dài nhất:** [khung LDTP](https://github.com/tinhonline262/c19-dubbing/issues/23) → [tải tệp về máy xử lý](https://github.com/tinhonline262/c19-dubbing/issues/24) → [gửi kết quả về](https://github.com/tinhonline262/c19-dubbing/issues/25) → [tách và ghép trong chuỗi](https://github.com/tinhonline262/c19-dubbing/issues/65) → [chép và đọc trong chuỗi](https://github.com/tinhonline262/c19-dubbing/issues/66) → [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/71).

**Cổng** ([nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/71)):

- 9 trên 10 video 5 phút tự xong, không ai phải can thiệp.
- Không ai xem được dữ liệu của người khác; đạt PI-1 đến PI-4 trong [design.md](design.md).
- Khởi động lại không mất job và không làm ai bị đăng xuất; khôi phục database trong 30 phút.
- Tắt máy xử lý duy nhất: owner nhận cảnh báo trong 10 phút.

**Không làm:** quản trị, credit, sửa lời, chia sẻ, nhiều ngôn ngữ đích.

## Phase 2: Nhiều máy, khớp hình

| Nhóm việc | Issue |
| --- | --- |
| Giao thức | [gửi tiếp khi đứt mạng](https://github.com/tinhonline262/c19-dubbing/issues/26), [giới hạn kết nối](https://github.com/tinhonline262/c19-dubbing/issues/117), [mã hóa đường truyền](https://github.com/tinhonline262/c19-dubbing/issues/116), [thử 50 client](https://github.com/tinhonline262/c19-dubbing/issues/28), [chặn làm hỏng hợp đồng cũ](https://github.com/tinhonline262/c19-dubbing/issues/123) |
| Lời khớp hình | [giọng Kokoro](https://github.com/tinhonline262/c19-dubbing/issues/115), [chọn giọng](https://github.com/tinhonline262/c19-dubbing/issues/120), [viết ngắn câu dài](https://github.com/tinhonline262/c19-dubbing/issues/118) |
| Phòng đo | [thời gian từng khâu](https://github.com/tinhonline262/c19-dubbing/issues/119), [công cụ chạy thí nghiệm](https://github.com/tinhonline262/c19-dubbing/issues/121), [dùng lại bản dịch](https://github.com/tinhonline262/c19-dubbing/issues/124), [dựng bốn laptop](https://github.com/tinhonline262/c19-dubbing/issues/122) |

**Chuỗi dài nhất:** [giọng Kokoro](https://github.com/tinhonline262/c19-dubbing/issues/115) → [chọn giọng](https://github.com/tinhonline262/c19-dubbing/issues/120) → [công cụ chạy thí nghiệm](https://github.com/tinhonline262/c19-dubbing/issues/121) → [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/125).

**Cổng** ([nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/125)): video 5 phút xong trong 5 phút với 3 máy; độ lệch p95 không quá 800 ms; tắt một
máy thì giao lại trong 40 giây; đứt mạng gửi lại không quá 2 MiB; 50 client không lỗi giao thức.

## Đồ án: đo kiểm, báo cáo, nộp bài

Đây là phần chấm nặng nhất. Đo TN1 đến TN4 và TN6 trong [design.md](design.md), mỗi cấu hình 3 lần, CSV có mã commit và cấu
hình máy. TN5 đo từ Phase 1. TN7 cần phần xem khi đang xử lý của Phase 3 nên không kịp vào báo cáo.

| Khi nào | Việc |
| --- | --- |
| Sau cổng 2 | [Viết mục 1 đến 6 của báo cáo](https://github.com/tinhonline262/c19-dubbing/issues/128) |
| 30/1 | [Chuẩn bị bốn laptop, đo thử](https://github.com/tinhonline262/c19-dubbing/issues/126) |
| 1/2 và 3/2 | Đo [tăng tốc](https://github.com/tinhonline262/c19-dubbing/issues/127), [độ lệch](https://github.com/tinhonline262/c19-dubbing/issues/129), [kênh LDTP](https://github.com/tinhonline262/c19-dubbing/issues/130), [mất một máy](https://github.com/tinhonline262/c19-dubbing/issues/131); [dựng hình](https://github.com/tinhonline262/c19-dubbing/issues/132); [quay video dự phòng](https://github.com/tinhonline262/c19-dubbing/issues/135) |
| 11–16/2 | [Viết mục 7 đến 10](https://github.com/tinhonline262/c19-dubbing/issues/133), [làm slide](https://github.com/tinhonline262/c19-dubbing/issues/134), [đóng gói mã nguồn](https://github.com/tinhonline262/c19-dubbing/issues/136) |
| 17–18/2 | [Kiểm lần cuối và nộp](https://github.com/tinhonline262/c19-dubbing/issues/137) |

## Phase 1B: Quản trị, credit, mua thử

| Nhóm việc | Issue |
| --- | --- |
| Khu quản trị | [quyền và nhật ký](https://github.com/tinhonline262/c19-dubbing/issues/90), [người dùng](https://github.com/tinhonline262/c19-dubbing/issues/94), [job và máy xử lý](https://github.com/tinhonline262/c19-dubbing/issues/95), [chỉnh credit](https://github.com/tinhonline262/c19-dubbing/issues/100), [đơn mua](https://github.com/tinhonline262/c19-dubbing/issues/102) |
| Credit | [sổ credit](https://github.com/tinhonline262/c19-dubbing/issues/89), [xem số dư](https://github.com/tinhonline262/c19-dubbing/issues/93), [trang tài khoản](https://github.com/tinhonline262/c19-dubbing/issues/97) |
| Mua thử qua Paddle | [tạo đơn mua](https://github.com/tinhonline262/c19-dubbing/issues/99), [khung thanh toán](https://github.com/tinhonline262/c19-dubbing/issues/138), [cộng credit đúng một lần](https://github.com/tinhonline262/c19-dubbing/issues/101), [nối sandbox](https://github.com/tinhonline262/c19-dubbing/issues/103) |
| Chất lượng | [chặn mã lạ trên web](https://github.com/tinhonline262/c19-dubbing/issues/87), [thử cả luồng bằng trình duyệt](https://github.com/tinhonline262/c19-dubbing/issues/96) |

**Chuỗi dài nhất:** [sổ credit](https://github.com/tinhonline262/c19-dubbing/issues/89) → [tạo đơn mua](https://github.com/tinhonline262/c19-dubbing/issues/99) → [cộng credit đúng một lần](https://github.com/tinhonline262/c19-dubbing/issues/101) → [đơn mua](https://github.com/tinhonline262/c19-dubbing/issues/102) → [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/104).

**Cổng** ([nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/104)):

- Owner mời, khóa người dùng, chỉnh credit và hủy job mà không vào server.
- Người dùng thường gọi mọi API quản trị đều nhận 404.
- Sổ credit lệch 0 so với các job đã xong, các lần chỉnh và các đơn mua thử.

Chỉ dùng sandbox của Paddle, không thu tiền thật. Chọn Paddle vì nhận người bán ở Việt Nam và tự lo thuế, hóa đơn; Stripe
không nhận. Tặng 60 credit khi mở tài khoản, bán 300 credit giá 19 $ và 1000 credit giá 49 $.

## Phase 3: Sửa lời và chia sẻ

| Nhóm việc | Issue |
| --- | --- |
| Sửa lời | [sửa một câu](https://github.com/tinhonline262/c19-dubbing/issues/139), [sửa trên dashboard](https://github.com/tinhonline262/c19-dubbing/issues/142), [sửa câu tiếng Việt](https://github.com/tinhonline262/c19-dubbing/issues/148), [bảng thuật ngữ](https://github.com/tinhonline262/c19-dubbing/issues/144), [đổi giọng](https://github.com/tinhonline262/c19-dubbing/issues/145), [dùng lại kết quả cũ](https://github.com/tinhonline262/c19-dubbing/issues/150), [giữ tiếng gốc nhỏ](https://github.com/tinhonline262/c19-dubbing/issues/146) |
| Xem khi đang xử lý | [phát từng đoạn](https://github.com/tinhonline262/c19-dubbing/issues/141), [trình phát](https://github.com/tinhonline262/c19-dubbing/issues/147) |
| Chia sẻ | [link chia sẻ](https://github.com/tinhonline262/c19-dubbing/issues/140), [trang xem](https://github.com/tinhonline262/c19-dubbing/issues/143), [báo vi phạm](https://github.com/tinhonline262/c19-dubbing/issues/149) |

**Chuỗi dài nhất:** [sửa một câu](https://github.com/tinhonline262/c19-dubbing/issues/139) → [sửa trên dashboard](https://github.com/tinhonline262/c19-dubbing/issues/142) → [sửa câu tiếng Việt](https://github.com/tinhonline262/c19-dubbing/issues/148) → [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/151).

**Cổng** ([nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/151)): sửa một câu có bản mới trong 1 phút; thu hồi link thì mất quyền xem ngay; xem được
trên điện thoại; đã đo TN7.

## Phase 4: CLI và khóa API

| Nhóm việc | Issue |
| --- | --- |
| Khóa API | [tạo và thu hồi khóa](https://github.com/tinhonline262/c19-dubbing/issues/152), [trang quản lý khóa](https://github.com/tinhonline262/c19-dubbing/issues/157), [tài liệu API](https://github.com/tinhonline262/c19-dubbing/issues/156) |
| Gửi video qua LDTP | [nhận video của người dùng](https://github.com/tinhonline262/c19-dubbing/issues/153), [mở cổng ra ngoài](https://github.com/tinhonline262/c19-dubbing/issues/159) |
| Dòng lệnh | [tải lên](https://github.com/tinhonline262/c19-dubbing/issues/27), [xem và tải kết quả](https://github.com/tinhonline262/c19-dubbing/issues/154), [hiển thị](https://github.com/tinhonline262/c19-dubbing/issues/155), [phát hành](https://github.com/tinhonline262/c19-dubbing/issues/158) |

**Chuỗi dài nhất:** [tạo và thu hồi khóa](https://github.com/tinhonline262/c19-dubbing/issues/152) → [nhận video của người dùng](https://github.com/tinhonline262/c19-dubbing/issues/153) → [tải lên](https://github.com/tinhonline262/c19-dubbing/issues/27) → [xem và tải kết quả](https://github.com/tinhonline262/c19-dubbing/issues/154) → [hiển thị](https://github.com/tinhonline262/c19-dubbing/issues/155) → [phát hành](https://github.com/tinhonline262/c19-dubbing/issues/158) → [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/160).

**Cổng** ([nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/160)): thu hồi khóa có hiệu lực trong 1 phút; CLI hiện đúng ở 80 và 100 cột; ghi ra tệp hoặc
pipe thì không có mã màu.

## Phase 5: Go-live

Chỉ [bật thu tiền thật](https://github.com/tinhonline262/c19-dubbing/issues/112) khi mọi điều kiện dưới đây có bằng chứng.

| Điều kiện | Vì sao | Issue |
| --- | --- | --- |
| Paddle duyệt tài khoản và website | Paddle xét trước khi cho bán, thời gian chờ lâu | [trang bán hàng](https://github.com/tinhonline262/c19-dubbing/issues/161), [tài khoản thật](https://github.com/tinhonline262/c19-dubbing/issues/105) |
| Nhanh như đã hứa, đo trên server thật | Người dùng bỏ đi trước khi xem kết quả | [nhận tiếng trước](https://github.com/tinhonline262/c19-dubbing/issues/201), [gửi tiếng trước từ trình duyệt](https://github.com/tinhonline262/c19-dubbing/issues/202), [bản cho máy không phát HEVC](https://github.com/tinhonline262/c19-dubbing/issues/203), [cổng đo tốc độ](https://github.com/tinhonline262/c19-dubbing/issues/204) |
| Mọi mô hình AI được phép dùng thương mại | Mô hình chép lời đang dùng cấm thương mại | [thay mô hình chép lời](https://github.com/tinhonline262/c19-dubbing/issues/106) |
| Hỏng một máy không mất dữ liệu | Credit lúc này là tiền thật, video là của khách | [PostgreSQL](https://github.com/tinhonline262/c19-dubbing/issues/109), [kho tệp trên cloud](https://github.com/tinhonline262/c19-dubbing/issues/164) |
| Mua, đổi, hủy gói được, có hóa đơn; khiếu nại thì trừ đúng | Khách tự làm, không phải nhờ | [gói tháng](https://github.com/tinhonline262/c19-dubbing/issues/108), [credit hết hạn](https://github.com/tinhonline262/c19-dubbing/issues/111), [trang khách hàng](https://github.com/tinhonline262/c19-dubbing/issues/110), [khiếu nại](https://github.com/tinhonline262/c19-dubbing/issues/170) |
| Người lạ đăng ký được mà không lấy credit tặng nhiều lần | Hết thời theo lời mời | [lưu sự đồng ý](https://github.com/tinhonline262/c19-dubbing/issues/163), [mở đăng ký](https://github.com/tinhonline262/c19-dubbing/issues/166), [tải dữ liệu của mình](https://github.com/tinhonline262/c19-dubbing/issues/171), [email thông báo](https://github.com/tinhonline262/c19-dubbing/issues/167) |
| Có hồ sơ chuyển dữ liệu cá nhân ra nước ngoài | Bước dịch gửi lời giảng ra nước ngoài | [lập hồ sơ](https://github.com/tinhonline262/c19-dubbing/issues/162) |
| Quản trị viên dùng xác minh 2 bước, đã rà bảo mật | Khu quản trị sửa được credit | [xác minh 2 bước](https://github.com/tinhonline262/c19-dubbing/issues/107), [rà bảo mật](https://github.com/tinhonline262/c19-dubbing/issues/168) |
| Biết hệ thống chịu được bao nhiêu và biết hỏng trước khách | Không đợi khách phàn nàn | [thử tải](https://github.com/tinhonline262/c19-dubbing/issues/172), [chia lượt công bằng](https://github.com/tinhonline262/c19-dubbing/issues/169), [log và cảnh báo](https://github.com/tinhonline262/c19-dubbing/issues/165), [xử lý sự cố](https://github.com/tinhonline262/c19-dubbing/issues/173) |
| Đã qua cổng 1B | | [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/104) |

**Chuỗi dài nhất:** [trang bán hàng](https://github.com/tinhonline262/c19-dubbing/issues/161) → [tài khoản thật](https://github.com/tinhonline262/c19-dubbing/issues/105) → [bật thu tiền thật](https://github.com/tinhonline262/c19-dubbing/issues/112).

## Phase 6: Mở rộng

| Nhóm việc | Issue |
| --- | --- |
| Tiện ích Chrome | [dải tiếng riêng](https://github.com/tinhonline262/c19-dubbing/issues/174), [khung tiện ích](https://github.com/tinhonline262/c19-dubbing/issues/175), [đồng bộ với hình](https://github.com/tinhonline262/c19-dubbing/issues/176), [các trạng thái](https://github.com/tinhonline262/c19-dubbing/issues/177), [chạy trên YouTube](https://github.com/tinhonline262/c19-dubbing/issues/178), [lên cửa hàng Chrome](https://github.com/tinhonline262/c19-dubbing/issues/179), [khảo sát nguồn phụ đề](https://github.com/tinhonline262/c19-dubbing/issues/189) |
| Thêm ngôn ngữ | [chọn ngôn ngữ đích](https://github.com/tinhonline262/c19-dubbing/issues/184), [tiếng Nhật](https://github.com/tinhonline262/c19-dubbing/issues/190), [tiếng Anh sang tiếng Việt](https://github.com/tinhonline262/c19-dubbing/issues/188) |
| Nhiều máy điều phối | [hàng đợi trong database](https://github.com/tinhonline262/c19-dubbing/issues/180), [tiến độ chung](https://github.com/tinhonline262/c19-dubbing/issues/183), [tệp dở dùng chung](https://github.com/tinhonline262/c19-dubbing/issues/181), [việc theo lịch chạy một lần](https://github.com/tinhonline262/c19-dubbing/issues/182), [hai máy điều phối](https://github.com/tinhonline262/c19-dubbing/issues/186) |
| Thêm máy khi đông | [khóa riêng từng máy](https://github.com/tinhonline262/c19-dubbing/issues/185), [tự thêm bớt máy](https://github.com/tinhonline262/c19-dubbing/issues/187) |

**Chuỗi dài nhất:** [dải tiếng riêng](https://github.com/tinhonline262/c19-dubbing/issues/174) → [khung tiện ích](https://github.com/tinhonline262/c19-dubbing/issues/175) → [đồng bộ với hình](https://github.com/tinhonline262/c19-dubbing/issues/176) → [các trạng thái](https://github.com/tinhonline262/c19-dubbing/issues/177) → [chạy trên YouTube](https://github.com/tinhonline262/c19-dubbing/issues/178) → [lên cửa hàng Chrome](https://github.com/tinhonline262/c19-dubbing/issues/179) → [nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/191).

**Cổng** ([nghiệm thu](https://github.com/tinhonline262/c19-dubbing/issues/191)): tắt một máy điều phối mà không mất job nào; thời gian chờ p95 dưới 10 phút trong tối
cao điểm; tiện ích cài được từ cửa hàng, lệch p95 dưới 200 ms.

## Khi trễ thì cắt gì

Ngày nộp đồ án không dời. Trễ thì cắt theo thứ tự: việc production của Phase 1 (mốc 16/1 ở trên), Phase 1B, phần chọn giọng,
rồi phần viết ngắn câu (khi đó TN2 chỉ còn so hai chế độ). Giữ giao thức, phân việc và số liệu đo. Việc còn dở ngày 4/2 để tới
22/2.

## Công cụ thêm theo phase

Chỉ thêm khi tới lúc cần, vì mỗi công cụ đều tốn công bảo trì.

| Công cụ | Dùng cho | Phase |
| --- | --- | --- |
| JaCoCo | Đo độ phủ ca thử | đã có |
| [ArchUnit](https://www.archunit.org/) | Chặn vi phạm kiến trúc trong CI | 1 |
| Testcontainers | PostgreSQL và SeaweedFS thật trong ca thử | 1 |
| [WireMock](https://github.com/wiremock/wiremock) | Giả Gemini, sau đó giả Paddle | 1, 1B |
| [Toxiproxy](https://github.com/Shopify/toxiproxy) | Cắt mạng, thêm trễ, bóp băng thông | 2 |
| [buf](https://github.com/bufbuild/buf) | Chặn PR làm hỏng `.proto` cũ | 2 |
| [Playwright](https://playwright.dev/) | Thử cả luồng trong trình duyệt | 1B |
| [Paddle.js](https://github.com/PaddleHQ/paddle-js-wrapper) | Mở khung thanh toán | 1B |
| [hls.js](https://github.com/video-dev/hls.js) | Xem video khi đang xử lý | 3 |
| [picocli](https://github.com/remkop/picocli) | Đọc tham số dòng lệnh | 4 |
| [k6](https://github.com/grafana/k6) | Tải REST, không dùng cho LDTP | 5 |
| [Mediabunny](https://github.com/Vanilagy/mediabunny) | Tách tiếng khỏi video ngay trong trình duyệt | 5 |
| Grafana, Loki, Alloy | Gom log và cảnh báo | 5 |

Không dùng jqwik (tác giả không muốn agent AI dùng), JMeter và Gatling (trùng k6).
