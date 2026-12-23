# logging

Cấu hình log dùng chung cho `coordinator` và `worker`.

**Trạng thái:** dùng được.

## Có gì

| Thành phần | Việc |
| --- | --- |
| `logback.xml` | một đầu ra stdout; đọc `LOG_FORMAT` và `LOG_LEVEL` |
| `MaskingEncoder` | in chữ hoặc JSON rồi che khóa trên cả dòng, gồm stack trace |
| `LogContext` | đặt khóa MDC và trả lại như cũ khi đóng |

| Biến môi trường | Giá trị | Mặc định |
| --- | --- | --- |
| `LOG_FORMAT` | `text`, `json`; giá trị khác thì cảnh báo và in chữ | `text` |
| `LOG_LEVEL` | `ERROR`, `WARN`, `INFO`, `DEBUG`, `TRACE` | `INFO` |

```java
try (var context = LogContext.open()
        .with(LogContext.Key.JOB_ID, jobId)
        .with(LogContext.Key.TASK_ID, taskId)) {
    log.info("leased");
}
```

## Ràng buộc

- Không phụ thuộc Spring.
- Việc che chỉ là lưới an toàn cho khóa. Lời giảng và prompt phải bọc trong
  `vn.c19.core.model.Sensitive`; quy tắc ở [quy ước mã](../docs/code-convention.md#log).

## Chạy thử

```bash
mvn -pl logging -am test
```
