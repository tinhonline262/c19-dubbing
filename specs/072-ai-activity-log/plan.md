# Implementation Plan: Ghi nhật ký AI cho từng task và xuất ra Excel sau mỗi lần merge

**Branch**: `072-ai-activity-log` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Một script Python ghi từng dòng JSONL cạnh spec, kiểm task đã xong có log, và dựng bảng Excel từ toàn bộ
log. CI chặn PR thiếu log. Sau khi merge, một workflow dựng lại Excel và đẩy lên nhánh `ai-log`.

## Technical Context

**Language/Version**: Python 3.9 trở lên, chỉ thư viện chuẩn; Bash trong GitHub Actions

**Primary Dependencies**: không có

**Storage**: `specs/NNN-ten/ai-log.jsonl` là nguồn duy nhất; Excel luôn dựng lại được từ đó

**Testing**: `unittest`

**Target Platform**: Linux, macOS, Windows; runner `ubuntu-24.04`

**Project Type**: công cụ dòng lệnh trong repo

**Constraints**: chạy bằng đúng lệnh `python .specify/scripts/ai_log.py ...` mà không phải cài gì

**Scale/Scope**: vài trăm spec, vài nghìn dòng log

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Tạo Excel | Tự ghi các tệp XML của định dạng xlsx bằng `zipfile` | `openpyxl`: phải cài thêm; Python của Ubuntu và Debian chặn `pip install` toàn máy nên lệnh của owner sẽ lỗi |
| Nơi để Excel | Nhánh `ai-log` do CI ghi | Commit vào `main`: nhánh `main` chỉ nhận PR, và hai PR song song sẽ xung đột vì tệp nhị phân |
| Ô văn bản | Ghi kiểu `inlineStr`, không bao giờ là công thức | Để Excel tự đoán kiểu: nội dung bắt đầu bằng `=` thành công thức |
| Kết quả lặp lại được | Thời gian trong tệp zip cố định | Thời gian thật: mỗi lần merge sinh một commit dù log không đổi |
| Task bị chặn rồi xong | Thêm dòng mới; đã `done` thì không nhận thêm `done` | Sửa dòng cũ: mất dấu vết |

## Constitution Check

| Nguyên tắc | Kết quả |
| --- | --- |
| V. Không để lộ khóa | Đạt. gitleaks đang quét cả `specs/`; luật cấm ghi khóa, lời giảng, toàn văn prompt |
| VI. Dữ liệu không tin cậy | Đạt. Nội dung log chỉ được ghi thành văn bản, không chạy, không thành công thức |
| IX. Java 21 và Maven | Không áp dụng cho script quy trình; không thêm thư viện |
| Quy trình: spec trước mã | Owner đưa yêu cầu và luật ghi log ngày 23/12/2026; spec này ghi lại đúng yêu cầu đó |

Quyền của workflow: chỉ chạy khi `push` vào `main`, nên không bao giờ chạy mã của PR với quyền ghi.

## Project Structure

```text
.specify/scripts/ai_log.py              append, check, export
.specify/scripts/tests/test_ai_log.py   ca thử
.github/workflows/ci.yml                thêm bước kiểm trong repo-checks
.github/workflows/ai-log.yml            xuất Excel sau khi merge
logs/                                   kết quả export trên máy, git bỏ qua
```
