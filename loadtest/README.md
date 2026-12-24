# loadtest

Tạo nhiều client giả cùng tải lên để đo kênh LDTP.

**Trạng thái:** chưa có lệnh nào; chạy thì báo vậy và thoát với mã 2. Bắt đầu ở [#28](https://github.com/tinhonline262/c19-dubbing/issues/28).

## Trách nhiệm (theo thiết kế)

- Chạy 1, 10 và 50 client, mỗi client một tệp 5 MB (thử nghiệm TN3).
- Xuất CSV: thông lượng, thời gian tải p95, số lỗi.

## Phụ thuộc và ràng buộc

- Chỉ dùng `protocol`.
- Mỗi tệp CSV phải ghi mã commit và cấu hình máy; thiếu thì số liệu không được dùng.

## Chạy

```bash
mvn -pl loadtest -am package -DskipTests
java -jar loadtest/target/loadtest.jar
```

## Đọc thêm

- [Đo kiểm](../docs/design.md#đo-kiểm)
