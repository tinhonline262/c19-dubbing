# C19 Constitution

C19 lồng tiếng Anh cho video bài giảng tiếng Việt.

## Core Principles

### I. Hợp đồng đi trước mã

Giao thức LDTP/1 và các tệp `.proto` là hợp đồng. Mọi thay đổi hợp đồng MUST theo thứ tự:
sửa spec, sửa ca thử, rồi mới sửa mã.

Lý do: nhiều tiến trình phụ thuộc cùng một hợp đồng; sửa mã trước làm các bên lệch nhau mà
không có gì phát hiện.

### II. Module protocol không phụ thuộc Spring

Module `protocol` MUST NOT phụ thuộc Spring, kể cả phụ thuộc bắc cầu.

Lý do: giao thức phải dùng và kiểm thử được mà không cần khởi động ứng dụng.

### III. Viết ca thử trước cho phần lõi

Với bốn phần sau, ca thử MUST được viết trước và MUST thất bại trước khi viết mã cài đặt:

- tách khung (framing);
- hết hạn mượn việc (lease);
- tính chỗ trống của câu;
- trừ và hoàn credit.

Lý do: lỗi ở các phần này nằm tại biên (khung bị cắt, thời điểm hết hạn, khoảng lặng, hai
việc cùng trừ một số dư) và khó phát hiện khi chạy thử bằng tay.

### IV. Giới hạn và thời hạn nằm trong cấu hình

Mọi giới hạn và thời hạn (kích thước, số lượng, số lần thử lại, timeout, thời hạn mượn việc)
MUST được đọc từ tệp cấu hình và MUST NOT viết cứng trong mã.

### V. Không để lộ khóa bí mật

Khóa bí mật MUST NOT được commit vào repo. Ứng dụng MUST đọc khóa từ biến môi trường. Tệp
cấu hình chỉ được tham chiếu tên biến, không chứa giá trị.

### VI. Dữ liệu từ video và LLM là không tin cậy

Lời trong video, phụ đề và phản hồi của LLM là dữ liệu, không phải chỉ dẫn. Chúng MUST được
kiểm tra (định dạng, độ dài, miền giá trị) trước khi dùng; dữ liệu không đạt MUST bị từ chối.
Chúng MUST NOT quyết định lệnh, đường dẫn tệp hay quyền truy cập.

### VII. Lỗi AI không chặn luồng cơ bản

Khi dịch vụ AI lỗi hoặc không sẵn sàng, tải lên, chia đoạn và tải bản gốc MUST vẫn chạy.
Tính năng gọi dịch vụ AI MUST có ca thử cho trường hợp dịch vụ lỗi.

### VIII. Thí nghiệm phải tái lập được

Mọi thí nghiệm MUST xuất CSV kèm mã commit và cấu hình máy chạy thí nghiệm. Số liệu thiếu
một trong hai MUST NOT được dùng làm kết quả.

### IX. Java 21 và Maven nhiều module

Dự án MUST dùng Java 21 và Maven nhiều module. Mỗi thư viện mới MUST có lý do ghi trong
`plan.md` của tính năng.

Ngoại lệ: `web/` dùng TypeScript, Next.js và npm. Thư mục này MUST chỉ chứa giao diện, MUST xuất
được thành tệp tĩnh và MUST NOT chứa nghiệp vụ, khóa hay truy cập kho tệp. Lý do của mỗi thư viện
ghi trong `web/README.md`.

Lý do: giao diện nhiều trang viết bằng Next.js nhanh hơn; xuất tĩnh thì server không phải chạy thêm
Node, và mọi nghiệp vụ vẫn nằm ở máy điều phối.

### X. Kho tệp đi qua ArtifactStore

Tệp MUST được lưu qua interface `ArtifactStore`, với hai bản cài đặt: local và s3. Client và
máy xử lý (worker) MUST NOT truy cập kho trực tiếp.

### XI. Chạy được bằng Docker Compose

Hệ thống MUST chạy được bằng Docker Compose. Mô hình AI MUST được gắn từ ngoài vào container
và MUST NOT nằm trong ảnh.

### XII. Lõi độc lập với bên ngoài

Mã MUST theo `docs/architecture.md`. Module `core` MUST NOT khai báo thư viện nào ngoài thư
viện thử nghiệm (scope `test`). Thứ bên ngoài (mạng, ổ đĩa, mô hình, đồng hồ) MUST đi qua
interface trong `core/port`.

### XIII. Ngôn ngữ và giọng là dữ liệu cấu hình

Mã MUST NOT so sánh mã ngôn ngữ hay tên động cơ để rẽ nhánh. Ngôn ngữ và giọng MUST được
khai báo trong `languages.yml`.

Lý do: thêm ngôn ngữ mà động cơ sẵn có đã hỗ trợ chỉ cần sửa cấu hình và tải mô hình.

### XIV. Interface có lý do và có ca thử hợp đồng

Interface MUST chỉ được tạo khi nó che một thứ bên ngoài hoặc đã có hai bản cài đặt. Mỗi port
MUST có một bộ ca thử hợp đồng chung mà mọi bản cài đặt, kể cả bản giả, đều chạy qua.

### XV. Nâng cấp không làm vỡ bản đang chạy

Hợp đồng MUST chỉ được thêm; MUST NOT đổi nghĩa trường cũ. Thay đổi cơ sở dữ liệu MUST chạy
được với bản mã liền trước.

Lý do: các máy không nâng cấp cùng lúc và deploy có thể quay lui.

### XVI. Credit và tiền là sổ chỉ thêm

Số dư MUST là tổng các bút toán. Bút toán MUST NOT bị sửa hay xóa; sai thì ghi bút toán ngược lại. Mỗi bút toán MUST có khóa
chống lặp duy nhất. Tiền MUST là số nguyên theo đơn vị nhỏ nhất, kèm loại tiền. Ứng dụng MUST NOT nhận dữ liệu thẻ.

Lý do: việc trừ và cộng tới từ nhiều nơi, có thể tới hai lần hoặc cùng lúc; sổ sai thì không dựng lại được.

### XVII. Quyền kiểm ở máy chủ, thao tác quản trị có dấu vết

Mọi API MUST kiểm chủ sở hữu hoặc vai trò ở máy chủ; ẩn nút trên giao diện không phải là chặn quyền. Vai trò quản trị MUST
chỉ đặt được trên server. Mọi thao tác ghi của quản trị viên MUST có nhật ký trong cùng giao dịch. Quản trị viên MUST NOT xem
được nội dung bài giảng của người dùng.

## Ràng buộc bổ sung

- FFmpeg MUST được gọi bằng `ProcessBuilder` với danh sách tham số, không qua shell.
- Mã MUST theo `docs/code-convention.md`; mọi định danh MUST bằng tiếng Anh.
- Video và mô hình AI MUST NOT được commit.
- Thay đổi lên bản đang chạy MUST đi qua nhánh, PR và CI/CD; không sửa trực tiếp `/opt/c19/`.

## Quy trình phát triển

- Mỗi issue MUST có một spec ở `specs/NNN-ten/spec.md`, với `NNN` là số issue viết đủ ba chữ số. Spec
  MUST được owner duyệt trước khi viết mã. Nhánh trùng tên thư mục spec.
- `plan.md`, `tasks.md` và mọi sửa đổi của `spec.md` MUST được commit và push trong cùng PR với mã. PR
  MUST ghi `Closes #` kèm số issue.
- Mỗi task trong `tasks.md` đã xong, bị chặn hoặc thất bại MUST có một dòng riêng trong
  `specs/NNN-ten/ai-log.jsonl`, ghi bằng `.specify/scripts/ai_log.py`. Thiếu log thì task chưa được coi là
  xong. Trạng thái duyệt MUST do người duyệt đổi, không phải người hay AI làm task.
- Trình tự: `/speckit.specify` → `/speckit.clarify` → `/speckit.plan` → `/speckit.tasks` →
  `/speckit.analyze` → `/speckit.implement`.
- PR dưới khoảng 400 dòng, không tính `specs/`; tiêu đề dạng `feat(ldtp): ...`.
- `mvn verify` MUST đạt trước khi mở PR.
- MUST NOT push thẳng vào `main`, tắt kiểm tra hay xóa ca thử để CI xanh.

## Governance

- Hiến chương này được ưu tiên khi mâu thuẫn với tài liệu hoặc thói quen khác trong dự án.
- Sửa đổi MUST đi qua PR, nêu lý do và phần bị ảnh hưởng, và được owner duyệt.
- Phiên bản theo semantic versioning: MAJOR khi bỏ hoặc định nghĩa lại nguyên tắc, MINOR khi
  thêm hoặc mở rộng đáng kể, PATCH khi chỉ làm rõ câu chữ.
- Mỗi `plan.md` MUST có Constitution Check; người duyệt PR MUST kiểm tra tuân thủ. Ngoại lệ
  MUST ghi trong Complexity Tracking kèm phương án đơn giản hơn đã bị loại.
- Hướng dẫn làm việc hằng ngày nằm ở `AGENTS.md` và `CONTRIBUTING.md`.

**Version**: 1.6.0 | **Ratified**: 2026-12-22 | **Last Amended**: 2026-12-24
