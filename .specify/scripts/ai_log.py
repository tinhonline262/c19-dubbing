#!/usr/bin/env python3
"""Nhật ký AI: mỗi task trong tasks.md một dòng ở specs/<spec>/ai-log.jsonl.

append  ghi một dòng ngay khi xong, bị chặn hoặc thất bại ở một task
check   tìm task đã đánh dấu xong mà thiếu log, và dòng log sai
export  dựng logs/ai-activity-log.xlsx từ mọi log
"""
import argparse
import json
import re
import subprocess
import sys
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import NamedTuple
from xml.sax.saxutils import escape, quoteattr

ROOT = Path(__file__).resolve().parents[2]
REPO_URL = "https://github.com/tinhonline262/c19-dubbing"
OUTPUT = "logs/ai-activity-log.xlsx"
STATUSES = ("done", "blocked", "failed")
REVIEWS = ("pending", "approved", "changes_requested")
FIELDS = ("ts", "spec", "issue", "phase", "task", "action", "status", "files", "model", "prompt_ref", "review", "author")
MAX_ACTION = 500
VIETNAM = timezone(timedelta(hours=7))

TASK_LINE = re.compile(r"^\s*- \[([ xX])\] (T\d+)\b", re.MULTILINE)
GITHUB_ACCOUNT = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]{0,38}")
NOREPLY_EMAIL = re.compile(r"(?:\d+\+)?([^@+]+)@users\.noreply\.github\.com")
VAGUE_ACTION = re.compile(r"^(cập nhật|sửa|chỉnh|thêm|làm|hoàn thành|update|fix|edit)\s+(code|mã|file|tệp|task)\b", re.IGNORECASE)


class LogError(Exception):
    pass


class Link(NamedTuple):
    text: str
    url: str


def read_tasks(spec_dir):
    """Mã task → đã đánh dấu xong hay chưa."""
    path = spec_dir / "tasks.md"
    if not path.is_file():
        return {}
    return {task: mark != " " for mark, task in TASK_LINE.findall(path.read_text(encoding="utf-8"))}


def read_log(spec_dir):
    """Các dòng log hợp lệ và danh sách lỗi kèm số dòng."""
    path = spec_dir / "ai-log.jsonl"
    entries, errors = [], []
    if not path.is_file():
        return entries, errors
    tasks = read_tasks(spec_dir)
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        try:
            entry = json.loads(line)
            problem = find_problem(entry, spec_dir.name, tasks)
        except ValueError:
            problem = "không phải JSON"
        if problem:
            errors.append(f"specs/{spec_dir.name}/ai-log.jsonl:{number}: {problem}")
        else:
            entries.append(entry)
    return entries, errors


def find_problem(entry, spec, tasks):
    if not isinstance(entry, dict) or set(entry) != set(FIELDS):
        return "thiếu hoặc thừa trường"
    if entry["spec"] != spec:
        return f"ghi nhầm spec {entry['spec']}"
    if entry["task"] not in tasks:
        return f"{entry['task']} không có trong tasks.md"
    if entry["status"] not in STATUSES or entry["review"] not in REVIEWS:
        return "trạng thái lạ"
    if not GITHUB_ACCOUNT.fullmatch(str(entry["author"])):
        return "author không phải tên tài khoản GitHub"
    try:
        has_offset = datetime.fromisoformat(entry["ts"]).tzinfo is not None
    except (TypeError, ValueError):
        has_offset = False
    return None if has_offset else "thời điểm sai dạng"


def spec_dirs(root):
    return sorted(path for path in (root / "specs").glob("*") if path.is_dir())


def git(root, *arguments):
    return subprocess.run(["git", "-C", str(root), *arguments], capture_output=True, text=True, encoding="utf-8")


def ask_gh():
    try:
        answer = subprocess.run(["gh", "api", "user", "--jq", ".login"], capture_output=True, text=True, encoding="utf-8")
    except FileNotFoundError:
        return ""
    return answer.stdout.strip() if answer.returncode == 0 else ""


def find_account(root):
    """Tên tài khoản GitHub của người chạy; hỏi gh sau cùng vì phải gọi mạng."""
    email = NOREPLY_EMAIL.fullmatch(git(root, "config", "user.email").stdout.strip())
    account = git(root, "config", "github.user").stdout.strip() or (email.group(1) if email else ask_gh())
    if not GITHUB_ACCOUNT.fullmatch(account):
        raise LogError("chưa biết tài khoản GitHub của bạn; chạy: git config --global github.user <tên-tài-khoản>")
    return account


def normalize_file(name, root):
    path = Path(name)
    path = (path if path.is_absolute() else root / path).resolve()
    if root not in path.parents:
        raise LogError(f"{name} nằm ngoài repo")
    relative = path.relative_to(root).as_posix()
    # Tệp vừa bị xóa thì git còn biết
    if not path.is_file() and git(root, "cat-file", "-e", f"HEAD:{relative}").returncode != 0:
        raise LogError(f"không có tệp {name}")
    return relative


def append(options, root):
    spec_dir = root / "specs" / Path(options.spec).name
    tasks = read_tasks(spec_dir)
    if options.task not in tasks:
        raise LogError(f"{options.task} không có trong specs/{spec_dir.name}/tasks.md")
    action = " ".join(options.action.split())
    if len(action.split()) < 4 or len(action) > MAX_ACTION or VAGUE_ACTION.match(action):
        raise LogError(f"--action phải nói rõ đã làm gì và kết quả, từ 4 từ tới {MAX_ACTION} ký tự")
    entries, errors = read_log(spec_dir)
    if errors:
        raise LogError("\n".join(errors))
    if any(entry["task"] == options.task and entry["status"] == "done" for entry in entries):
        raise LogError(f"{options.task} đã có log done; việc mới thì thêm task mới vào tasks.md")

    issue = re.match(r"\d+", spec_dir.name)
    entry = {
        "ts": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "spec": spec_dir.name,
        "issue": int(issue.group()) if issue else None,
        "phase": options.phase,
        "task": options.task,
        "action": action,
        "status": options.status,
        "files": [normalize_file(name, root) for name in options.files],
        "model": options.model,
        "prompt_ref": options.prompt_ref,
        "review": options.review,
        "author": find_account(root),
    }
    with (spec_dir / "ai-log.jsonl").open("a", encoding="utf-8", newline="\n") as log:
        log.write(json.dumps(entry, ensure_ascii=False) + "\n")
    print(f"Đã ghi {options.task} ({options.status}) vào specs/{spec_dir.name}/ai-log.jsonl")
    return 0


def check(_, root):
    problems = []
    for spec_dir in spec_dirs(root):
        entries, errors = read_log(spec_dir)
        problems += errors
        logged = {entry["task"] for entry in entries if entry["status"] == "done"}
        for task, is_ticked in read_tasks(spec_dir).items():
            if is_ticked and task not in logged:
                problems.append(f"specs/{spec_dir.name}: {task} đã đánh dấu xong nhưng chưa có log done")
            elif task in logged and not is_ticked:
                problems.append(f"specs/{spec_dir.name}: {task} có log done nhưng chưa đánh dấu trong tasks.md")
    if problems:
        print("\n".join(problems), file=sys.stderr)
        return 1
    print("Nhật ký AI đủ.")
    return 0


def export(options, root):
    details = [["Thời điểm (giờ Việt Nam)", "Issue", "Spec", "Pha", "Task", "Việc đã làm", "Trạng thái", "Tệp đã sửa",
                "Nguồn prompt", "Duyệt", "Người chạy"]]
    summary = [["Issue", "Spec", "Tên", "Người chạy", "Số task", "Xong", "Bị chặn", "Thất bại", "Đã duyệt"]]
    people = [["Người chạy", "Issue", "Spec", "Task", "Xong", "Bị chặn", "Thất bại", "Đã duyệt", "Lần ghi cuối"]]
    all_entries, by_person, problems = [], {}, []
    for spec_dir in spec_dirs(root):
        entries, errors = read_log(spec_dir)
        problems += errors
        if entries:
            all_entries += entries
            summary.append(summarize(spec_dir, entries))
            for entry in entries:
                by_person.setdefault((entry["author"], entry["spec"]), []).append(entry)
    if problems:
        raise LogError("\n".join(problems))
    for entry in sorted(all_entries, key=lambda entry: datetime.fromisoformat(entry["ts"])):
        details.append([datetime.fromisoformat(entry["ts"]), entry["issue"], link_spec(entry["spec"]), entry["phase"],
                        entry["task"], entry["action"], entry["status"], "\n".join(entry["files"]), entry["prompt_ref"],
                        entry["review"], entry["author"]])
    for (author, spec), entries in sorted(by_person.items()):
        tasks = ", ".join(sorted({entry["task"] for entry in entries}))
        last = max(datetime.fromisoformat(entry["ts"]) for entry in entries)
        people.append([author, entries[0]["issue"], link_spec(spec), tasks, *count_tasks(entries), last])
    output = root / options.output
    output.parent.mkdir(parents=True, exist_ok=True)
    write_workbook(output, [("Nhật ký", details, (22, 8, 44, 12, 8, 70, 12, 44, 40, 12, 22)),
                            ("Tổng hợp", summary, (8, 44, 70, 22, 10, 8, 10, 10, 10)),
                            ("Theo người", people, (22, 8, 44, 44, 8, 10, 10, 10, 22))])
    print(f"Đã xuất {len(all_entries)} dòng vào {options.output}")
    return 0


def link_spec(spec):
    path = f"specs/{spec}/spec.md"
    return Link(path, f"{REPO_URL}/blob/main/{path}")


def count_tasks(entries):
    """Số task xong, bị chặn, thất bại, đã duyệt, theo dòng sau cùng của mỗi task."""
    latest = {entry["task"]: entry for entry in entries}.values()
    return [*(sum(entry["status"] == status for entry in latest) for status in STATUSES),
            sum(entry["review"] == "approved" for entry in latest)]


def summarize(spec_dir, entries):
    spec = spec_dir / "spec.md"
    title = spec.read_text(encoding="utf-8").partition("\n")[0] if spec.is_file() else ""
    authors = "\n".join(sorted({entry["author"] for entry in entries}))
    return [entries[0]["issue"], link_spec(spec_dir.name), title.partition(": ")[2] or title, authors,
            len(read_tasks(spec_dir)), *count_tasks(entries)]


# Phần dưới ghi định dạng xlsx tối thiểu: một tệp zip chứa XML. Không dùng thư viện để lệnh chạy được ngay.
NAMESPACE = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
RELATIONS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PACKAGE = "http://schemas.openxmlformats.org/package/2006"
XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
NOT_IN_XML = re.compile("[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]")
BODY_STYLE, HEADER_STYLE, DATE_STYLE, LINK_STYLE = 0, 1, 2, 3

STYLES = f"""{XML}<styleSheet xmlns="{NAMESPACE}">
<numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy\\ hh:mm"/></numFmts>
<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
<font><u/><sz val="11"/><color rgb="FF15309F"/><name val="Calibri"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FF15309F"/></patternFill></fill></fills>
<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="4">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="left" vertical="top"/></xf>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>"""


def cell_xml(reference, value, style):
    if value is None or value == "":
        return f'<c r="{reference}" s="{style}"/>'
    if isinstance(value, datetime):
        local = value.astimezone(VIETNAM).replace(tzinfo=None)
        days = (local - datetime(1899, 12, 30)) / timedelta(days=1)
        return f'<c r="{reference}" s="{DATE_STYLE}"><v>{days:.8f}</v></c>'
    if isinstance(value, int):
        return f'<c r="{reference}" s="{style}"><v>{value}</v></c>'
    if isinstance(value, Link):
        value, style = value.text, LINK_STYLE
    text = escape(NOT_IN_XML.sub("", str(value)))
    return f'<c r="{reference}" s="{style}" t="inlineStr"><is><t xml:space="preserve">{text}</t></is></c>'


def sheet_parts(number, rows, widths):
    """Trang tính và tệp quan hệ chứa địa chỉ của các liên kết."""
    last = f"{chr(64 + len(widths))}{len(rows)}"  # mọi trang đều dưới 26 cột
    columns = "".join(f'<col min="{i}" max="{i}" width="{width}" customWidth="1"/>' for i, width in enumerate(widths, 1))
    body = "".join(
        f'<row r="{r}">' + "".join(cell_xml(f"{chr(64 + c)}{r}", value, HEADER_STYLE if r == 1 else BODY_STYLE)
                                   for c, value in enumerate(row, 1)) + "</row>"
        for r, row in enumerate(rows, 1))
    links = [(f"{chr(64 + c)}{r}", value.url) for r, row in enumerate(rows, 1) for c, value in enumerate(row, 1)
             if isinstance(value, Link)]
    references = "".join(f'<hyperlink ref="{cell}" r:id="rId{i}"/>' for i, (cell, _) in enumerate(links, 1))
    targets = "".join(f'<Relationship Id="rId{i}" Type="{RELATIONS}/hyperlink" Target={quoteattr(url)} '
                      'TargetMode="External"/>' for i, (_, url) in enumerate(links, 1))
    return {
        f"xl/worksheets/sheet{number}.xml":
        f'{XML}<worksheet xmlns="{NAMESPACE}" xmlns:r="{RELATIONS}"><sheetViews><sheetView workbookViewId="0">'
        '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
        f'<cols>{columns}</cols><sheetData>{body}</sheetData><autoFilter ref="A1:{last}"/>'
        + (f"<hyperlinks>{references}</hyperlinks>" if links else "") + "</worksheet>",
        f"xl/worksheets/_rels/sheet{number}.xml.rels":
        f'{XML}<Relationships xmlns="{PACKAGE}/relationships">{targets}</Relationships>',
    }


def write_workbook(path, sheets):
    numbers = range(1, len(sheets) + 1)
    office = "application/vnd.openxmlformats-officedocument.spreadsheetml"
    parts = {
        "[Content_Types].xml": f'{XML}<Types xmlns="{PACKAGE}/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        f'<Override PartName="/xl/workbook.xml" ContentType="{office}.sheet.main+xml"/>'
        f'<Override PartName="/xl/styles.xml" ContentType="{office}.styles+xml"/>'
        + "".join(f'<Override PartName="/xl/worksheets/sheet{n}.xml" ContentType="{office}.worksheet+xml"/>'
                  for n in numbers) + "</Types>",
        "_rels/.rels": f'{XML}<Relationships xmlns="{PACKAGE}/relationships">'
        f'<Relationship Id="rId1" Type="{RELATIONS}/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": f'{XML}<workbook xmlns="{NAMESPACE}" xmlns:r="{RELATIONS}"><sheets>'
        + "".join(f'<sheet name="{escape(sheets[n - 1][0])}" sheetId="{n}" r:id="rId{n}"/>' for n in numbers)
        + "</sheets></workbook>",
        "xl/_rels/workbook.xml.rels": f'{XML}<Relationships xmlns="{PACKAGE}/relationships">'
        + "".join(f'<Relationship Id="rId{n}" Type="{RELATIONS}/worksheet" Target="worksheets/sheet{n}.xml"/>'
                  for n in numbers)
        + f'<Relationship Id="rId{len(sheets) + 1}" Type="{RELATIONS}/styles" Target="styles.xml"/></Relationships>',
        "xl/styles.xml": STYLES,
    }
    for n in numbers:
        parts.update(sheet_parts(n, *sheets[n - 1][1:]))
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as book:
        for name, content in parts.items():
            # Thời gian cố định: cùng dữ liệu thì ra cùng một tệp
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            book.writestr(info, content.encode("utf-8"))


def parse(arguments):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)

    add = commands.add_parser("append", help="ghi một dòng cho một task")
    add.add_argument("--spec", required=True, help="thư mục spec, ví dụ specs/072-ai-activity-log")
    add.add_argument("--phase", required=True, help="pha trong tasks.md, ví dụ setup, us1")
    add.add_argument("--task", required=True, help="mã task, ví dụ T003")
    add.add_argument("--action", required=True, help="việc đã làm và kết quả")
    add.add_argument("--status", required=True, choices=STATUSES)
    add.add_argument("--files", nargs="*", default=[], help="tệp đã sửa; bỏ trống nếu không sửa tệp nào")
    add.add_argument("--model", default="")
    add.add_argument("--prompt-ref", default="", help="đường dẫn hoặc tóm tắt prompt, không dán toàn văn")
    add.add_argument("--review", default="pending", choices=["pending"], help="người duyệt đổi sau, trong tệp JSONL")
    add.set_defaults(run=append)

    commands.add_parser("check", help="tìm task thiếu log").set_defaults(run=check)

    out = commands.add_parser("export", help="xuất Excel")
    out.add_argument("--output", default=OUTPUT)
    out.set_defaults(run=export)
    return parser.parse_args(arguments)


def main(arguments=None, root=ROOT):
    options = parse(arguments)
    try:
        return options.run(options, root)
    except LogError as error:
        print(f"ai_log: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    # Windows mặc định không in được tiếng Việt
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    sys.exit(main())
