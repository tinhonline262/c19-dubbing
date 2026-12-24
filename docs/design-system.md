# Hệ thiết kế

Quy tắc giao diện cho landing, dashboard và web demo. Token nằm ở `web/app/globals.css`, thành phần ở
`web/components/ui/`, trang xem trực tiếp là `/design-system`. Đổi token hoặc thành phần thì sửa tệp
này và trang đó trong cùng PR.

## Nguyên tắc

1. **Một thang xanh, có nghĩa.** Xám là tiếng gốc hoặc phần chưa làm. Màu nhấn là tiếng Anh, phần đã xong
   và hành động chính. Biểu đồ, trục thời gian và tiến độ đều theo quy ước này.
2. **Phân lớp bằng viền, không bằng bóng.** Viền 1 px `line`, nền sáng dần `canvas` → `surface` → `raised`.
   Quầng sáng chỉ dành cho nút chính và từ khóa.
3. **Chữ rõ dấu.** Tiếng Việt cần dòng cao hơn chữ Latin; không đặt `line-height` tiêu đề dưới 1,18. Tracking âm phải
   kèm `word-spacing` 0,08em, nếu không các từ dính vào nhau.
4. **Chuyển động có lý do.** Chỉ dùng để cho thấy trạng thái đổi hoặc dẫn mắt theo nội dung khi cuộn.
5. **Nói đúng hiện trạng.** Dữ liệu mẫu và phần giả lập phải ghi rõ ngay trên màn hình.

## Logo

Một chu kỳ sóng vuông cắt làm đôi: nửa dưới là tiếng gốc, nửa trên là chính hình đó xoay 180° và lệch một
ô, tức cùng một câu ở ngôn ngữ khác. Lưới 38 = 4 ô × 8 + 3 khe × 2.

| Dùng ở đâu | Cỡ | Nguồn |
| --- | --- | --- |
| Đầu trang | mark 26 px, chữ 15 px, cách 8 px | `<Logo />` |
| Chân trang | mark 28 px, chữ 16 px | `<Logo size="footer" />` |
| Favicon 16, 32 px | trắng trên nền `accent` | `web/app/favicon.ico` |
| Biểu tượng 180 px | trắng trên nền `accent` | `web/app/apple-icon.png` |
| Slide, in ấn | đen hoặc trắng | `web/public/brand/*.svg` |

- Mark chỉ một màu, theo `currentColor`. Không gradient, bóng, viền hay bo góc.
- Chữ `c19` luôn viết thường và là nét vẽ (gốc là Be Vietnam Pro 600), không gõ bằng phông của trang.
- Khoảng trống quanh mark ít nhất bằng một ô, tức 8/38 cạnh của nó.
- Favicon vẽ riêng theo pixel (16 px: ô 2, khe 2; 32 px: ô 5, khe 2). Đừng thu nhỏ từ SVG, hai nửa sẽ dính nhau.

## Màu

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `canvas` | `#050812` | Nền trang |
| `surface` | `#0a1022` | Thẻ, hộp thoại |
| `raised` | `#161e38` | Nhãn, nền thanh tiến độ, mục đang chọn |
| `line`, `line-strong` | trắng 10%, 20% | Viền; viền của ô nhập |
| `ink`, `muted`, `faint` | `#f4f5f6`, `#a7afc3`, `#828ba3` | Chữ chính, chữ phụ, nhãn |
| `source` | `#5a6580` | Tiếng gốc, phần chưa làm; không dùng cho chữ |
| `accent-deep` | `#0b43a2` | Nền chìm, đầu của dải màu |
| `accent` | `#2c4cfd` | Nền nút chính, phần đã xong |
| `accent-hover` | `#6f8bff` | Mức giữa của thanh đo, nét của `text-outline` |
| `accent-glow` | `#8197fe` | Viền sáng, vòng focus |
| `accent-fg` | `#9fc7ff` | Chữ và biểu tượng màu nhấn |
| `accent-soft`, `accent/10` | màu nhấn 20%, 10% | Nền vùng được nhấn; nền nhạt hơn |
| `selected`, `selected-fg` | `#1a2452`, `#cfe0ff` | Mục đang chọn |
| `danger`, `danger-soft` | `#ff7f78`, 12% | Chỉ khi có lỗi hoặc thao tác không hoàn lại được |

- Bảng màu mặc định của Tailwind đã bị xóa, nên lớp như `text-blue-500` không có tác dụng.
- Không dùng `accent` làm màu chữ hay `accent-hover` làm nền chữ trắng: tương phản không đủ. Chữ thì dùng `accent-fg`.
- Shader dùng cùng thang này ở `web/components/effects/signal-colors.ts`; đổi token thì sửa cả hai.
- Chỉ có giao diện tối.
- Nền trang giới thiệu chuyển sắc qua `tone` của `Section`: `rise` → `flood` → `fall` đi liền nhau để
  `accent-deep` dâng lên rồi rút xuống; `glowLeft`, `glowRight` cho các phần ở giữa. Trên nền `accent-deep` dùng
  chữ từ `white/70`, không dùng `muted` hay `faint`. Dashboard không dùng `accent-deep`.

## Chữ

Có hai bề mặt. **Dashboard là mặc định**: Be Vietnam Pro và JetBrains Mono, cỡ chữ và viền giữ nguyên. **Trang giới
thiệu** có phông và thang chữ riêng, bật bằng `data-surface="site"` ở `<main>`. Thành phần dùng chung cần khác đi trên
trang giới thiệu thì thêm lớp với tiền tố `site:`, không sửa lớp gốc.

Thang của trang giới thiệu:

| Lớp | Cỡ, tracking, độ đậm | Phông | Dùng cho |
| --- | --- | --- | --- |
| `text-display` | 30–38 px, −0,045em, 700 | Inter Tight | Tiêu đề đầu trang, câu tuyên bố |
| `text-figure` | 44 px, −0,045em, 700 | Inter Tight | Số liệu lớn, giá |
| `text-title` | 20 px, −0,02em, 600 | Inter Tight | Tiêu đề phần |
| `text-heading` | 15 px, −0,01em, 600 | Inter Tight | Tiêu đề nhỏ |
| `serif-accent` | 21 px nghiêng, 36–46 px ở tiêu đề trang chủ | Instrument Serif | **Chỉ câu tiếng Anh**, kèm `lang="en"` |
| `eyebrow` | 10 px, 0,16em, in hoa | Geist Mono | Nhãn trên mỗi khối |
| `text-lead`, `text-base`, `text-sm`, `text-xs` | 15, 13, 12, 11 px | Inter | Câu dẫn, nội dung, nhãn, nhật ký |

- Dashboard: `text-heading` 20 px, `text-base` 16 px, `text-sm` 14 px, `text-xs` 12 px. Không dùng `eyebrow`, chữ nhấn hay
  `serif-accent`.
- Phần tử không phải `h1`–`h3` thì thêm `font-display` cùng `text-display`, `text-figure`, `text-title`.
- Instrument Serif không có dấu tiếng Việt. Dùng cho tiếng Việt thì chữ có dấu rơi sang phông khác.
- Inter và Inter Tight nằm trong `web/app/fonts/`, vì bản Google Fonts phát đã bỏ `ss01`, `cv11`.
- Dòng nội dung không quá 62 ký tự. Số đứng cạnh nhãn hoặc đổi liên tục thì thêm `tabular-nums`.

| Chữ nhấn | Dùng cho | Không dùng cho |
| --- | --- | --- |
| `text-glow` | Một tới hai từ khóa trong tiêu đề, qua `highlight` | Cả câu |
| `text-gradient` | Một con số hoặc một cụm trên nền `canvas`, `surface` | Trên `accent-deep`: khúc giữa chìm vào nền |
| `text-outline` | Số liệu lớn | Câu, chữ dưới 24 px |

## Nút

Kiểu nút theo mẫu nightshift: góc vuông, chữ mono đậm, viền 1 px, bấm thì lún 1 px.

| Kiểu | Hình | Dùng cho |
| --- | --- | --- |
| `primary` | Nền màu nhấn, vân ngang, quầng sáng, dấu `>` đứng trước | Hành động chính, một nút mỗi vùng |
| `secondary` | Chỉ có viền và chữ màu nhấn | Hành động phụ |
| `ghost` | Chỉ có chữ | Hủy, đóng, thanh công cụ |
| `danger` | Viền và chữ màu lỗi | Xóa |

Dấu `>` do CSS thêm và không được đọc lên, nên đừng gõ vào nhãn. Nút chính không kèm biểu tượng nào khác.

## Khoảng cách, góc, chuyển động

- Khoảng cách theo thang 4 px của Tailwind. Phần landing cách nhau 64–96 px, thẻ có lề trong 16–24 px.
- Nút, ô nhập, nhãn góc vuông. Thẻ và hộp thoại dùng `rounded-lg` (4 px). `rounded-full` cho chấm trạng thái,
  công tắc, thanh đo, và `Segmented` trên trang giới thiệu.
- `frame` là khung rộng tối đa 1344 px có hai viền dọc; `frame-pad` là lề trong của khung.
- Phản hồi thao tác 150–300 ms, hiện khi cuộn 800 ms, đường cong `ease-out`.
- Phần tử cần hiện dần khi cuộn thì thêm `data-reveal`, không tự viết ScrollTrigger.
- Bật "giảm chuyển động" thì tắt cuộn mượt, nhiễu chữ, hiện dần; phần giả lập đứng yên tới khi bấm chạy.
- Hiệu ứng nằm ở `web/components/effects/` và chỉ dùng cho các trang giới thiệu. Dashboard không dùng.

| Hiệu ứng | Dùng cho | Giới hạn |
| --- | --- | --- |
| `DotTerrain`, `DotMorph`, `DotGlobe` | Đầu trang chủ, câu tuyên bố, cuối trang | Mỗi màn hình một cái |
| `GlassPanel` | Thẻ trên lưới chấm ở đầu trang chủ | Một tấm mỗi trang: bộ lọc GPU chạy ở mọi khung hình |
| `TextScramble` | Nhãn `eyebrow` và tiêu đề đầu trang: nhiễu rồi nhả từng chữ một lần | |
| `TranslatedTitle` | Tiêu đề trang chủ: tiếng Việt và bản tiếng Anh thay phiên nhau, mỗi câu dừng 2,5 giây; ra khỏi màn hình thì tạm dừng | Chỉ trang chủ |
| `WordReveal` | Tiêu đề phần và câu tuyên bố: từng từ sáng dần theo cuộn | Không dùng cho đoạn văn |
| `ScrollProgress` | Thanh 3 px trên đỉnh trang giới thiệu | Đã có trong khung, không đặt thêm |
| `HandoffStack` | Ba tới bốn chặng có thứ tự, tấm sau đè tấm trước | Một lần mỗi trang; màn hẹp hoặc thấp thì cuộn thường |
| `PointerMotion` | `tilt` cho thẻ minh họa, `magnetic` cho nút chính lớn | Không bọc biểu mẫu |
| `BorderBeam` | Gói nổi bật, bảng đang chạy | Một vệt mỗi màn hình |
| `HorizontalScroll` | Chuỗi bước có thứ tự | Một lần mỗi trang |
| `Marquee` | Danh sách ngắn, chỉ để lướt | Không chứa liên kết |
| `UsageDots` | Lượng dùng theo phút ở trang bảng giá | Không ghi giá hay số phút của gói khi chưa chốt |
| `Spotlight`, `CountUp` | Ô tính năng; số liệu có nguồn | |

## Thành phần

| Thành phần | Tệp | Dùng khi | Không dùng khi |
| --- | --- | --- | --- |
| `Button`, `ButtonLink` | `button.tsx` | Hành động; `ButtonLink` khi chuyển trang | Hai nút `primary` trong một vùng |
| `PriorityMeter` | `data.tsx` | Một tỷ lệ có nhãn và số | Tiến độ của job: dùng `Progress` |
| `ConnectorGauge` | `data.tsx` | Thứ đang vơi dần, như thời hạn mượn việc | So sánh nhiều giá trị |
| `Scrubber` | `scrubber.tsx` | Chọn một mức hoặc vị trí trên dải liên tục | Cần nhập số chính xác |
| `CodeBlock` | `code-block.tsx` | Trích cấu hình YAML, có tên tệp và nút chép | Lệnh một dòng |
| `Badge`, `StatusDot` | `badge.tsx` | Trạng thái ngắn, luôn kèm chữ | Trang trí |
| `Card` | `card.tsx` | Gom một đối tượng | Lồng thẻ trong thẻ |
| `Segmented` | `segmented.tsx` | 2–4 lựa chọn ngắn, đổi ngay | Nhiều hơn 4: dùng `Select` |
| `Tabs` | `tabs.tsx` | Các phần ngang hàng của một đối tượng | Chuyển trang |
| `Field`, `Input`, `Select`, `Switch` | `field.tsx` | Biểu mẫu; ô nhập luôn nằm trong `Field` | Chỉ có placeholder, không nhãn |
| `Table` | `table.tsx` | Dữ liệu cần so theo cột | Bố cục |
| `Progress`, `Skeleton` | `feedback.tsx` | Biết phần trăm; đang tải lần đầu | |
| `Alert`, `EmptyState` | `feedback.tsx` | Báo việc đã xảy ra; danh sách trống | Báo thành công của thao tác hiển nhiên |
| `Dialog`, `Sheet` | `dialog.tsx`, `sheet.tsx` | Việc phải xong trước khi quay lại; menu trên màn hình hẹp | Nội dung đọc dài |
| `Accordion` | `accordion.tsx` | Câu trả lời dài, không phải ai cũng đọc | Nội dung bắt buộc đọc |

Thành phần tương tác dựng trên Base UI hoặc phần tử HTML gốc, nên bàn phím và trình đọc màn hình chạy sẵn.

## Lời viết

- Nút là động từ nói rõ việc sẽ xảy ra: "Tải phụ đề Việt", không viết "Xác nhận".
- Lỗi nói điều đã xảy ra và cách xử lý. Trang trống chỉ ra việc làm đầu tiên.
- Gọi cùng một thứ bằng cùng một tên: video, đoạn, máy xử lý, máy điều phối, tiếng gốc, tiếng Anh.
- Không ghi khách hàng, số liệu hay giá chưa có thật. Số ước tính phải ghi là ước tính.

## Kiểm trước khi mở PR

- Không tràn ngang ở 375 px; nút chạm cao từ 32 px.
- Đi hết trang bằng phím Tab, vòng focus luôn thấy.
- Chữ thường tương phản từ 4,5:1 với nền.
- Bật "giảm chuyển động" vẫn đủ nội dung.
