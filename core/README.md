# core

Mô hình và luật nghiệp vụ của C19. Không biết Spring, mạng, ổ đĩa hay mô hình AI.

**Trạng thái:** chưa có mã; bắt đầu ở P2 (PR 2.1).

## Trách nhiệm (theo thiết kế)

| Gói | Chứa |
| --- | --- |
| `model` | `Job`, `DubSpec`, `Lang`, `Voice`, `Capability` |
| `usecase` | xếp job, giao việc, khớp câu (`SlotPolicy`) |
| `port` | interface cho mọi thứ bên ngoài: `ArtifactStore`, `JobRepository`, `SpeechRecognizer`, `SpeechSynthesizer`, `Translator`, `LanguageCatalog`, `MediaSource` |

## Ràng buộc

- Không phụ thuộc module nào và không thư viện nào ngoài scope `test`.
- `coordinator` và `worker` phụ thuộc vào `core`, không có chiều ngược lại.
- Không rẽ nhánh theo mã ngôn ngữ hay tên động cơ.
- Mỗi port có một bộ ca thử hợp đồng mà mọi bản cài đặt đều chạy qua.
- Tính chỗ trống của câu phải viết ca thử trước.

## Chạy thử

```bash
mvn -pl core test
```

## Đọc thêm

- [Kiến trúc mã](../docs/architecture.md)
- [Chuỗi AI và khớp thời gian](../docs/design.md#chuỗi-ai-và-khớp-thời-gian)
