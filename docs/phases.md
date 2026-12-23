# Các phase

Dự án có 5 phase theo thứ người dùng nhận được, không theo module. Phase sau chỉ bắt đầu khi phase trước qua cổng.
Issue của từng phase nằm trong [milestone](https://github.com/tinhonline262/c19-dubbing/milestones); mỗi issue có một
spec trong `specs/`.

| Phase | Người dùng nhận được gì | Hạn |
| --- | --- | --- |
| 1. End-to-End Dubbing MVP | Đăng nhập, tải video trên web, nhận bản tiếng Anh; owner tự quản người dùng và credit | 10/1/2027 |
| 2. Nhiều máy, khớp hình | Nhanh hơn nhờ nhiều máy, lời khớp hình hơn, đứt mạng không phải gửi lại từ đầu | 20/1/2027 |
| 3. Sửa lời và chia sẻ | Sửa từng câu, xem khi đang xử lý, gửi link cho người khác | 30/1/2027 |
| 4. CLI và khóa API | Tải lên và lấy kết quả bằng dòng lệnh | song song, sau cổng A |
| 5. Go-live | Bán gói thật, dữ liệu và mô hình đủ điều kiện thương mại | sau 19/2/2027 |

**Mốc của đồ án:** ngừng viết mã 4/2, báo cáo và slide 11–18/2, nộp 18/2 (hạn 19/2).

## Phase 1: End-to-End Dubbing MVP

| Nhóm việc | Issue chính |
| --- | --- |
| Luồng lồng tiếng | [#59](https://github.com/tinhonline262/c19-dubbing/issues/59), [#62](https://github.com/tinhonline262/c19-dubbing/issues/62), [#45](https://github.com/tinhonline262/c19-dubbing/issues/45), [#65](https://github.com/tinhonline262/c19-dubbing/issues/65), [#66](https://github.com/tinhonline262/c19-dubbing/issues/66), [#53](https://github.com/tinhonline262/c19-dubbing/issues/53), [#64](https://github.com/tinhonline262/c19-dubbing/issues/64), [#98](https://github.com/tinhonline262/c19-dubbing/issues/98) |
| Tài khoản | [#33](https://github.com/tinhonline262/c19-dubbing/issues/33), [#88](https://github.com/tinhonline262/c19-dubbing/issues/88), [#97](https://github.com/tinhonline262/c19-dubbing/issues/97), [#70](https://github.com/tinhonline262/c19-dubbing/issues/70) |
| Dashboard người dùng | [#38](https://github.com/tinhonline262/c19-dubbing/issues/38), [#60](https://github.com/tinhonline262/c19-dubbing/issues/60), [#93](https://github.com/tinhonline262/c19-dubbing/issues/93) |
| Khu quản trị | [#90](https://github.com/tinhonline262/c19-dubbing/issues/90), [#94](https://github.com/tinhonline262/c19-dubbing/issues/94), [#95](https://github.com/tinhonline262/c19-dubbing/issues/95), [#100](https://github.com/tinhonline262/c19-dubbing/issues/100), [#102](https://github.com/tinhonline262/c19-dubbing/issues/102) |
| Credit | [#89](https://github.com/tinhonline262/c19-dubbing/issues/89), [#93](https://github.com/tinhonline262/c19-dubbing/issues/93), [#91](https://github.com/tinhonline262/c19-dubbing/issues/91) |
| Mua credit qua Stripe, chế độ thử | [#99](https://github.com/tinhonline262/c19-dubbing/issues/99), [#101](https://github.com/tinhonline262/c19-dubbing/issues/101), [#103](https://github.com/tinhonline262/c19-dubbing/issues/103) |
| Vận hành | [#21](https://github.com/tinhonline262/c19-dubbing/issues/21), [#63](https://github.com/tinhonline262/c19-dubbing/issues/63), [#67](https://github.com/tinhonline262/c19-dubbing/issues/67), [#92](https://github.com/tinhonline262/c19-dubbing/issues/92), [#46](https://github.com/tinhonline262/c19-dubbing/issues/46), [#87](https://github.com/tinhonline262/c19-dubbing/issues/87) |
| Chất lượng mã | [#86](https://github.com/tinhonline262/c19-dubbing/issues/86), [#96](https://github.com/tinhonline262/c19-dubbing/issues/96), [#49](https://github.com/tinhonline262/c19-dubbing/issues/49) |

Phase này có hai cổng, để phần thanh toán không giữ chân phần lồng tiếng. **Qua cổng A là bắt đầu được Phase 2.**

**Cổng A, luồng lồng tiếng** ([#71](https://github.com/tinhonline262/c19-dubbing/issues/71)):

- 9 trên 10 video 5 phút tự xong, không ai phải can thiệp.
- Không ai xem được dữ liệu của người khác; đạt PI-1 đến PI-4 trong [design.md](design.md).
- Khởi động lại không mất job và không làm ai bị đăng xuất; khôi phục database trong 30 phút.
- Tắt máy xử lý duy nhất: owner nhận cảnh báo trong 10 phút.

**Cổng B, quản trị và credit** ([#104](https://github.com/tinhonline262/c19-dubbing/issues/104)):

- Owner mời, khóa người dùng, chỉnh credit và hủy job mà không vào server.
- Người dùng thường gọi mọi API quản trị đều nhận 404.
- Sổ credit lệch 0 so với các job đã xong, các lần chỉnh và các đơn mua thử.

**Không làm:** thu tiền thật, sửa lời, chia sẻ, nhiều ngôn ngữ đích.

## Phase 2: Nhiều máy, khớp hình

**Cổng:** video 5 phút xong trong 5 phút với 3 máy; độ lệch p95 không quá 800 ms; tắt một máy thì giao lại trong 40 giây;
đứt mạng gửi lại không quá 2 MiB; 50 client không lỗi giao thức.

Các thử nghiệm TN1 đến TN4 và TN6 trong [design.md](design.md) đo ở phase này, mỗi cấu hình 3 lần, CSV có mã commit và cấu
hình máy. TN5 đo ở [#22](https://github.com/tinhonline262/c19-dubbing/issues/22). Đây là phần chấm nặng nhất của đồ án.

## Phase 3: Sửa lời và chia sẻ

**Cổng:** sửa một câu có bản mới trong 1 phút; thu hồi link thì mất quyền xem ngay; xem được trên điện thoại. TN7 đo ở đây
nếu làm phần xem khi đang xử lý.

## Phase 4: CLI và khóa API

**Cổng:** thu hồi khóa có hiệu lực trong 1 phút; CLI hiện đúng ở 80 và 100 cột; ghi ra tệp hoặc pipe thì không có mã màu.

## Phase 5: Go-live

Phase 1 chỉ chạy Stripe ở chế độ thử. Chỉ bật thu tiền thật ([#112](https://github.com/tinhonline262/c19-dubbing/issues/112)) khi mọi điều kiện dưới đây có bằng chứng.

| Điều kiện | Vì sao | Issue |
| --- | --- | --- |
| Có pháp nhân và cổng thu tiền hợp lệ | Stripe không nhận doanh nghiệp đăng ký ở Việt Nam | [#105](https://github.com/tinhonline262/c19-dubbing/issues/105) |
| Mọi mô hình AI được phép dùng thương mại | Mô hình chép lời đang dùng cấm thương mại | [#106](https://github.com/tinhonline262/c19-dubbing/issues/106) |
| Khôi phục dữ liệu được tới từng phút | Credit lúc này là tiền thật | [#109](https://github.com/tinhonline262/c19-dubbing/issues/109) |
| Bán, hủy và đổi gói được, có hóa đơn | Khách tự làm, không phải nhờ | [#108](https://github.com/tinhonline262/c19-dubbing/issues/108), [#111](https://github.com/tinhonline262/c19-dubbing/issues/111), [#110](https://github.com/tinhonline262/c19-dubbing/issues/110) |
| Quản trị viên phải dùng xác minh 2 bước | Khu quản trị sửa được credit | [#107](https://github.com/tinhonline262/c19-dubbing/issues/107) |
| Đã qua cổng B | | [#104](https://github.com/tinhonline262/c19-dubbing/issues/104) |
| Đã hỏi người có chuyên môn về thuế và dữ liệu cá nhân | Bước dịch gửi lời giảng ra nước ngoài | [#112](https://github.com/tinhonline262/c19-dubbing/issues/112) |

Chuyển kho tệp sang S3 trên cloud và chạy nhiều máy điều phối sẽ chia issue khi tới phase này; thiết kế ở
[operations.md](operations.md).

## Khi trễ thì cắt gì

Trễ quá 3 ngày ở một cổng thì cắt phạm vi, không dời các phase sau. Thứ tự cắt: Phase 4, phần Stripe của Phase 1, Phase 3,
rồi phần credit và quản trị. Giữ giao thức, phân việc và số liệu đo.

## Công cụ thêm theo phase

Chỉ thêm khi tới lúc cần, vì mỗi công cụ đều tốn công bảo trì.

| Công cụ | Dùng cho | Phase |
| --- | --- | --- |
| JaCoCo | Đo độ phủ ca thử | đã có |
| [ArchUnit](https://www.archunit.org/) | Chặn vi phạm kiến trúc trong CI | 1 |
| Testcontainers | PostgreSQL và SeaweedFS thật trong ca thử | 1 |
| [WireMock](https://github.com/wiremock/wiremock) | Giả Gemini và Stripe | 1 |
| [Playwright](https://playwright.dev/) | Thử cả luồng trong trình duyệt | 1 |
| [Toxiproxy](https://github.com/Shopify/toxiproxy) | Cắt mạng, thêm trễ, bóp băng thông | 2 |
| [buf](https://github.com/bufbuild/buf) | Chặn PR làm hỏng `.proto` cũ | 2 |
| [k6](https://github.com/grafana/k6) | Tải REST, không dùng cho LDTP | 2 |

Không dùng jqwik (tác giả không muốn agent AI dùng), JMeter và Gatling (trùng k6).
