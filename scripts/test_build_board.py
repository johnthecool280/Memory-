#!/usr/bin/env python3
"""build_board.py must be idempotent, keep history, and order changelog entries newest first."""
import json, shutil, sys, tempfile, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_board as bb

TASKS = {"tasks": [
    {"id": "MEM-001", "title": "First", "owner": "Coding Specialist", "status": "review", "priority": "high",
     "pull_request_url": "https://github.com/o/r/pull/1", "dependencies": []},
    {"id": "MEM-002", "title": "Second", "owner": "Project Manager", "status": "backlog", "priority": "medium", "dependencies": ["MEM-001"]},
]}
KANBAN = "# Board\n\nintro\n\n## Backlog\n## To Do\n## In Progress\n## Review\n## Integration\n## Final Testing\n## Failed — Return to Project Manager\n## Blocked\n## Done\n"


class Build(unittest.TestCase):
    def setUp(self):
        self.d = Path(tempfile.mkdtemp())
        (self.d / "tasks.json").write_text(json.dumps(TASKS))
        (self.d / "KANBAN.md").write_text(KANBAN)
        (self.d / "CHANGELOG.md").write_text("# Changelog\n\n## 2026-12-19\n- old history line\n")
        (self.d / "changelog").mkdir()
        (self.d / "changelog" / "2026-12-20-a.md").write_text("- first change\n")
        (self.d / "changelog" / "2026-12-21-b.md").write_text("second change\n")
        (self.d / "changelog" / "notes.txt").write_text("ignored")

    def tearDown(self):
        shutil.rmtree(self.d)

    def write(self):
        for p, text in bb.build(self.d).items():
            p.write_text(text, encoding="utf-8")

    def test_idempotent(self):
        self.write()
        first = {p.name: p.read_text() for p in self.d.glob("*.md")}
        self.write()
        self.assertEqual(first, {p.name: p.read_text() for p in self.d.glob("*.md")})

    def test_changelog_newest_first_and_history_kept(self):
        self.write()
        t = (self.d / "CHANGELOG.md").read_text()
        self.assertLess(t.index("## 2026-12-21"), t.index("## 2026-12-20"))
        self.assertIn("- second change", t)
        self.assertIn("old history line", t)
        self.assertLess(t.index("- first change"), t.index("old history line"))

    def test_start_here_lists_tasks_and_waiting_on(self):
        self.write()
        t = (self.d / "START_HERE.md").read_text()
        self.assertIn("| MEM-002 | backlog | Project Manager | MEM-001 |", t)
        self.assertIn("[PR](https://github.com/o/r/pull/1)", t)


if __name__ == "__main__":
    unittest.main(verbosity=2)
