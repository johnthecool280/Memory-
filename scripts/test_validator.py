#!/usr/bin/env python3
"""Self-tests proving valid MEMORY data passes and invalid data fails."""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VALIDATOR = ROOT / "scripts" / "validate_tasks.py"

TASK = {
    "id": "MEM-999",
    "title": "Validator test fixture",
    "owner": "Testing Specialist",
    "status": "todo",
    "priority": "low",
    "acceptance_criteria": ["The fixture is validated."],
    "evidence": [],
    "requires_final_test": False,
}
BOARD = "# Test board\n\n## To Do\n- [ ] **MEM-999 — Validator test fixture**\n"


def run_validator(folder, task, board):
    tasks_file = folder / "tasks.json"
    board_file = folder / "KANBAN.md"
    tasks_file.write_text(json.dumps({"tasks": [task]}), encoding="utf-8")
    board_file.write_text(board, encoding="utf-8")
    return subprocess.run(
        [sys.executable, str(VALIDATOR), "--tasks-file", str(tasks_file),
         "--board-file", str(board_file)],
        capture_output=True, text=True, check=False,
    )


def main():
    with tempfile.TemporaryDirectory() as temp:
        folder = Path(temp)

        valid = run_validator(folder, TASK, BOARD)
        if valid.returncode != 0:
            print("FAIL: valid fixture should pass")
            print(valid.stdout, valid.stderr)
            return 1
        print("PASS: valid task data is accepted")

        invalid_task = dict(TASK, status="not-a-real-status")
        invalid = run_validator(folder, invalid_task, BOARD)
        if invalid.returncode == 0:
            print("FAIL: invalid status should fail validation")
            return 1
        print("PASS: invalid task data is rejected")

        mismatched_board = BOARD.replace("## To Do", "## Done")
        mismatch = run_validator(folder, TASK, mismatched_board)
        if mismatch.returncode == 0:
            print("FAIL: Kanban status mismatch should fail validation")
            return 1
        print("PASS: Kanban mismatch is rejected")

    print("All validator self-tests passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
