# Implementation Plan: Bỏ cột mô hình và thêm liên kết tới spec trong Excel nhật ký AI

**Branch**: `074-ai-log-spec-links` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Bỏ cột "Mô hình" khỏi hai trang. Ô "Spec" thành liên kết ngoài tới tệp trên nhánh `main`, ghi bằng phần
`hyperlinks` của trang và một tệp quan hệ cho mỗi trang.

## Technical Context

**Language/Version**: Python 3.9 trở lên, chỉ thư viện chuẩn

**Testing**: `unittest`

**Constraints**: cùng dữ liệu vẫn phải ra cùng một tệp

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Dạng liên kết | Liên kết ngoài khai trong tệp quan hệ | Công thức `HYPERLINK`: trái quy tắc không ghi công thức vào Excel |
| Địa chỉ repo | Hằng số trong script | Đọc từ `git remote`: mỗi máy một kết quả, Excel không còn giống nhau |
| Trường `model` trong JSONL | Giữ | Bỏ: đổi dạng log đang dùng và mất dữ liệu đã ghi |

## Constitution Check

Đạt. Không thêm thư viện, không đổi dạng dữ liệu đã ghi.
