# protocol

LDTP/1, giao thức TCP tự thiết kế chở tệp giữa máy điều phối và máy xử lý; từ Phase 4 cả CLI. Java thuần,
dùng chung cho cả hai đầu kết nối.

**Trạng thái:** chưa có mã; bắt đầu ở [#23](https://github.com/tinhonline262/c19-dubbing/issues/23).

## Trách nhiệm (theo thiết kế)

- Khung có phần đầu cố định 16 byte và nội dung tối đa 1 MiB, kiểm CRC-32.
- Loại thông điệp và mã lỗi.
- `LdtpClient` bằng Java thuần, cho máy xử lý, CLI và bộ thử tải. Máy chủ Netty nằm ở `coordinator`.

Bảng khung, thông điệp, mã lỗi và thời hạn **chỉ ghi ở
[design.md](../docs/design.md#giao-thức-tcp-tự-thiết-kế-ldtp1)**. Đó là hợp đồng: muốn đổi thì sửa
tài liệu và ca thử trước, mã sau.

## Ràng buộc

- Không phụ thuộc Spring.
- Ca thử viết trước cho tách khung: dữ liệu đến từng byte, nhiều khung dính nhau, sai CRC.

## Chạy thử

```bash
mvn -pl protocol test
```
