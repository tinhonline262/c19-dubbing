import contextlib
import io
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path
from unittest import mock
from xml.etree import ElementTree

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import ai_log  # noqa: E402

SPEC = "specs/007-demo"
ACTION = "Viết bộ tách khung, 12 ca thử đạt"
SHEET = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


class AiLogTest(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name).resolve()
        subprocess.run(["git", "init", "-q", str(self.root)], check=True)
        self.configure("github.user", "tester")
        self.configure("user.email", "")
        spec = self.root / SPEC
        spec.mkdir(parents=True)
        (spec / "spec.md").write_text("# Feature Specification: Bản thử\n", encoding="utf-8")
        self.write_tasks("- [ ] T001 Một\n- [ ] T002 [P] [US1] Hai\n")
        (self.root / "src").mkdir()
        (self.root / "src/a.txt").write_text("a", encoding="utf-8")
        self.log = spec / "ai-log.jsonl"

    def configure(self, key, value):
        subprocess.run(["git", "-C", str(self.root), "config", key, value], check=True)

    def write_tasks(self, text):
        (self.root / SPEC / "tasks.md").write_text(text, encoding="utf-8")

    def run_tool(self, *arguments):
        """Trả về (mã thoát, chữ đã in)."""
        output = io.StringIO()
        with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
            try:
                code = ai_log.main(list(arguments), self.root)
            except SystemExit as stop:
                code = stop.code
        return code, output.getvalue()

    def append(self, task="T001", status="done", action=ACTION, *extra):
        return self.run_tool("append", "--spec", SPEC, "--phase", "us1", "--task", task, "--action", action,
                             "--status", status, *extra)

    def entries(self):
        return [json.loads(line) for line in self.log.read_text(encoding="utf-8").splitlines()]

    def test_append_writes_one_pending_line(self):
        code, output = self.append("T001", "done", ACTION, "--files", "src/a.txt", "--model", "m1", "--prompt-ref", "p")

        self.assertEqual(0, code, output)
        [entry] = self.entries()
        self.assertEqual(("007-demo", 7, "T001", "done", ["src/a.txt"], "m1", "p", "pending"),
                         tuple(entry[key] for key in
                               ("spec", "issue", "task", "status", "files", "model", "prompt_ref", "review")))

    def test_append_records_github_account(self):
        self.append("T001")
        self.configure("github.user", "")
        self.configure("user.email", "123+octo-cat@users.noreply.github.com")
        self.append("T002")

        self.assertEqual(["tester", "octo-cat"], [entry["author"] for entry in self.entries()])

    def test_append_asks_gh_last_and_fails_without_account(self):
        self.configure("github.user", "")
        with mock.patch.object(ai_log, "ask_gh", return_value="from-gh"):
            self.append("T001")
        with mock.patch.object(ai_log, "ask_gh", return_value=""):
            code, output = self.append("T002")

        self.assertEqual(1, code)
        self.assertIn("git config --global github.user", output)
        self.assertEqual(["from-gh"], [entry["author"] for entry in self.entries()])

    def test_check_rejects_author_that_is_not_an_account(self):
        self.append()
        self.write_tasks("- [x] T001 Một\n")
        self.log.write_text(self.log.read_text(encoding="utf-8").replace('"tester"', '"Nguyễn Văn A"'), encoding="utf-8")

        code, output = self.run_tool("check")

        self.assertEqual(1, code)
        self.assertIn("ai-log.jsonl:1", output)

    def test_append_rejects_bad_input_and_keeps_log_unchanged(self):
        self.append()
        before = self.log.read_bytes()
        rejected = [
            ("T099", "done", ACTION),
            ("T002", "finished", ACTION),
            ("T002", "done", "cập nhật code"),
            ("T002", "done", "Sửa file cho task này xong rồi"),
            ("T002", "done", ACTION, "--files", "src/missing.txt"),
            ("T002", "done", ACTION, "--files", "../outside.txt"),
            ("T002", "done", ACTION, "--review", "approved"),
            ("T001", "done", "Ghi lại lần hai cho cùng một task"),
        ]
        for arguments in rejected:
            with self.subTest(arguments):
                code, output = self.append(*arguments)
                self.assertNotEqual(0, code)
                self.assertTrue(output)
        self.assertEqual(before, self.log.read_bytes())

    def test_blocked_task_can_be_finished_later(self):
        self.append("T001", "blocked", "Dừng vì thiếu mô hình chép lời")
        code, output = self.append("T001", "done")

        self.assertEqual(0, code, output)
        self.assertEqual(["blocked", "done"], [entry["status"] for entry in self.entries()])

    def test_deleted_file_known_to_git_is_accepted(self):
        git = ["git", "-C", str(self.root), "-c", "user.name=t", "-c", "user.email=t@example.com"]
        subprocess.run([*git, "add", "src/a.txt"], check=True)
        subprocess.run([*git, "commit", "-q", "-m", "a"], check=True)
        (self.root / "src/a.txt").unlink()

        code, output = self.append("T001", "done", ACTION, "--files", "src/a.txt")

        self.assertEqual(0, code, output)

    def test_check_names_finished_task_without_log(self):
        self.write_tasks("- [x] T001 Một\n- [X] T002 Hai\n- [ ] T003 Ba\n")
        self.append("T001")

        code, output = self.run_tool("check")

        self.assertEqual(1, code)
        self.assertIn("T002", output)
        self.assertNotIn("T001", output)
        self.assertNotIn("T003", output)

    def test_check_reports_logged_task_that_is_not_ticked(self):
        self.append("T001")

        code, output = self.run_tool("check")

        self.assertEqual(1, code)
        self.assertIn("T001", output)

    def test_check_points_at_broken_line(self):
        self.write_tasks("- [x] T001 Một\n")
        self.append("T001")
        with self.log.open("a", encoding="utf-8") as log:
            log.write("{hỏng\n")

        code, output = self.run_tool("check")

        self.assertEqual(1, code)
        self.assertIn("ai-log.jsonl:2", output)

    def test_check_ignores_spec_without_tasks(self):
        (self.root / SPEC / "tasks.md").unlink()

        self.assertEqual(0, self.run_tool("check")[0])

    def test_export_keeps_text_that_looks_like_a_formula(self):
        action = "=HYPERLINK(1) <b> & \"dấu nháy\" không được chạy"
        self.append("T001", "done", action)
        code, output = self.run_tool("export")

        self.assertEqual(0, code, output)
        rows = self.sheet_rows(1)
        self.assertEqual(2, len(rows))
        self.assertIn(action, rows[1])
        self.assertIn(7, rows[1])
        with zipfile.ZipFile(self.root / ai_log.OUTPUT) as book:
            self.assertNotIn(b"<f>", book.read("xl/worksheets/sheet1.xml"))

    def test_export_summary_counts_each_status_once_per_task(self):
        self.append("T001", "blocked", "Dừng vì thiếu mô hình chép lời")
        self.append("T001", "done")
        self.append("T002", "failed", "Bộ tách khung làm sai khung rỗng")
        self.run_tool("export")

        header, row = self.sheet_rows(2)
        summary = dict(zip(header, row))
        self.assertEqual(("Bản thử", 2, 1, 0, 1), (summary["Tên"], summary["Số task"], summary["Xong"],
                                                  summary["Bị chặn"], summary["Thất bại"]))

    def test_export_separates_people_sharing_a_spec(self):
        self.configure("github.user", "zoe")
        self.append("T001", "blocked", "Dừng vì thiếu mô hình chép lời")
        self.configure("github.user", "an")
        self.append("T001", "blocked", "Dừng vì chưa tải được mô hình")
        self.append("T001", "done")
        self.append("T002", "done")
        self.run_tool("export")

        header, *rows = self.sheet_rows(3)
        people = [dict(zip(header, row)) for row in rows]
        self.assertEqual([("an", "T001, T002", 2, 0), ("zoe", "T001", 0, 1)],
                         [(row["Người chạy"], row["Task"], row["Xong"], row["Bị chặn"]) for row in people])
        header, row = self.sheet_rows(2)
        self.assertEqual("an\nzoe", dict(zip(header, row))["Người chạy"])

    def test_export_keeps_specs_of_one_person_together(self):
        other = "specs/008-other"
        shutil.copytree(self.root / SPEC, self.root / other)
        self.append("T001")
        self.configure("github.user", "an")
        self.append("T002")
        self.configure("github.user", "tester")
        self.run_tool("append", "--spec", other, "--phase", "us1", "--task", "T001", "--action", ACTION, "--status", "done")
        self.run_tool("export")

        self.assertEqual([("an", 7), ("tester", 7), ("tester", 8)], [tuple(row[:2]) for row in self.sheet_rows(3)[1:]])
        self.assertEqual(f"{ai_log.REPO_URL}/blob/main/{other}/spec.md", self.sheet_links(3)["C4"])

    def test_export_works_without_any_log(self):
        code, output = self.run_tool("export")

        self.assertEqual(0, code, output)
        self.assertEqual([1, 1, 1], [len(self.sheet_rows(number)) for number in (1, 2, 3)])

    def test_export_links_every_row_to_its_spec(self):
        self.append()
        self.append("T002")
        self.run_tool("export")

        url = f"{ai_log.REPO_URL}/blob/main/{SPEC}/spec.md"
        self.assertEqual({"C2": url, "C3": url}, self.sheet_links(1))
        self.assertEqual({"B2": url}, self.sheet_links(2))
        self.assertEqual(f"{SPEC}/spec.md", self.sheet_rows(1)[1][2])

    def test_export_leaves_out_the_model(self):
        self.append("T001", "done", ACTION, "--model", "secret-model-name")
        self.run_tool("export")

        with zipfile.ZipFile(self.root / ai_log.OUTPUT) as book:
            content = "".join(book.read(name).decode("utf-8") for name in book.namelist())
        self.assertNotIn("secret-model-name", content)
        self.assertNotIn("Mô hình", content)
        self.assertEqual("secret-model-name", self.entries()[0]["model"])

    def test_export_is_reproducible(self):
        self.append()
        self.run_tool("export")
        first = (self.root / ai_log.OUTPUT).read_bytes()
        self.run_tool("export")

        self.assertEqual(first, (self.root / ai_log.OUTPUT).read_bytes())

    def sheet_links(self, number):
        """Ô → địa chỉ."""
        with zipfile.ZipFile(self.root / ai_log.OUTPUT) as book:
            relations = ElementTree.fromstring(book.read(f"xl/worksheets/_rels/sheet{number}.xml.rels"))
            sheet = ElementTree.fromstring(book.read(f"xl/worksheets/sheet{number}.xml"))
        targets = {relation.get("Id"): relation.get("Target") for relation in relations}
        return {link.get("ref"): targets[link.get(f"{{{ai_log.RELATIONS}}}id")]
                for link in sheet.iter(f"{SHEET}hyperlink")}

    def sheet_rows(self, number):
        with zipfile.ZipFile(self.root / ai_log.OUTPUT) as book:
            tree = ElementTree.fromstring(book.read(f"xl/worksheets/sheet{number}.xml"))
        rows = []
        for row in tree.iter(f"{SHEET}row"):
            values = []
            for cell in row.iter(f"{SHEET}c"):
                if cell.get("t") == "inlineStr":
                    values.append("".join(text.text or "" for text in cell.iter(f"{SHEET}t")))
                else:
                    value = cell.find(f"{SHEET}v")
                    values.append(float(value.text) if value is not None else None)
            rows.append(values)
        return rows


if __name__ == "__main__":
    unittest.main()
