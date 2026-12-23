# Implementation Plan: Ghi người chạy trong nhật ký AI bằng tên tài khoản GitHub

**Branch**: `076-ai-log-github-user` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

`append` tìm tên tài khoản GitHub từ cấu hình trên máy, không có thì hỏi `gh`. `check` từ chối tên sai dạng.

## Technical Context

**Language/Version**: Python 3.9 trở lên, chỉ thư viện chuẩn

**Testing**: `unittest`

## Quyết định

| Vấn đề | Chọn | Đã loại |
| --- | --- | --- |
| Thứ tự tìm | Cấu hình git trước, `gh` sau | Hỏi `gh` trước: mỗi lần ghi log phải gọi mạng |
| Không tìm được tên | Báo lỗi | Ghi tạm tên trong `user.name`: lại thành dữ liệu lẫn lộn |
| Dòng đã có | Đổi trường `author` một lần | Giữ bảng ánh xạ tên cũ trong mã |

## Constitution Check

Đạt. Không thêm thư viện. Dạng dòng log không đổi, chỉ đổi cách điền `author`.
