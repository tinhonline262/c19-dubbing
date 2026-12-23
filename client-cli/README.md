# client-cli

Công cụ dòng lệnh để tải video lên và tải kết quả về. Trình duyệt không mở được socket TCP thô nên
việc tải lên đi qua đây.

**Trạng thái:** chưa có lệnh nào; chạy thì báo vậy và thoát với mã 2. Bắt đầu ở P1 (PR 1.5).

## Trách nhiệm (theo thiết kế)

- Đăng nhập qua REST để lấy token, dùng token đó trong `HELLO` của LDTP.
- Tải lên, tải xuống; đứt mạng thì nối lại và tiếp tục, gửi lại không quá 2 MiB.
- Kiểm SHA-256 hai đầu.

## Phụ thuộc và ràng buộc

- Chỉ dùng `protocol`.
- Không truy cập kho tệp.

## Chạy

```bash
mvn -pl client-cli -am package -DskipTests
java -jar client-cli/target/client-cli.jar
```
