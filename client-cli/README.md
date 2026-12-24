# client-cli

Công cụ dòng lệnh để tải video lên và lấy kết quả, dành cho người có nhiều video. Người dùng thường tải trên web.

**Trạng thái:** chưa có lệnh nào; chạy thì báo vậy và thoát với mã 2. Làm ở Phase 4, từ [#27](https://github.com/tinhonline262/c19-dubbing/issues/27).

## Trách nhiệm (theo thiết kế)

- Đăng nhập bằng khóa API ([#152](https://github.com/tinhonline262/c19-dubbing/issues/152)), dùng khóa đó trong `HELLO` của LDTP.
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
