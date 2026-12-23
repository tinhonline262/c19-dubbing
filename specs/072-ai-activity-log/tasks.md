# Tasks: Ghi nhật ký AI cho từng task và xuất ra Excel sau mỗi lần merge

**Input**: [spec.md](./spec.md), [plan.md](./plan.md)

## Phase 1: Setup

- [x] T001 Cho git bỏ qua `logs/` và `__pycache__/` trong `.gitignore`

## Phase 2: User Story 1 - Ghi, kiểm và xuất nhật ký (P1)

- [x] T002 [US1] Viết ca thử cho ba lệnh trong `.specify/scripts/tests/test_ai_log.py` và thấy chúng thất bại
- [x] T003 [US1] Viết lệnh `append` trong `.specify/scripts/ai_log.py`
- [x] T004 [US1] Viết lệnh `check` trong `.specify/scripts/ai_log.py`
- [x] T005 [US1] Viết lệnh `export` trong `.specify/scripts/ai_log.py`
- [x] T006 [US1] Chạy ca thử và `check` trong job `repo-checks` của `.github/workflows/ci.yml`
- [x] T007 [US1] Viết `.github/workflows/ai-log.yml` xuất Excel lên nhánh `ai-log` sau khi merge
- [x] T008 [P] [US1] Ghi luật vào hiến pháp, `AGENTS.md`, `CONTRIBUTING.md`, `docs/design.md`

## Phase 3: Kiểm chứng

- [ ] T009 Mở tệp Excel bằng phần mềm bảng tính và thử bước đẩy lên nhánh `ai-log` trên repo tạm
