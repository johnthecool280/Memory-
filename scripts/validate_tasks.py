#!/usr/bin/env python3
"""Validate MEMORY task data, Kanban synchronization, and workflow safety gates."""

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

STATUSES = {
    "backlog", "todo", "in_progress", "review", "integration",
    "final_testing", "failed", "blocked", "done",
}
REQUIRED = {"id", "title", "owner", "status", "priority",
            "acceptance_criteria", "evidence", "requires_final_test"}
BOARD_SECTIONS = {
    "backlog": "Backlog",
    "todo": "To Do",
    "in_progress": "In Progress",
    "review": "Review",
    "integration": "Integration",
    "final_testing": "Final Testing",
    "failed": "Failed — Return to Project Manager",
    "blocked": "Blocked",
    "done": "Done",
}


def read_board_sections(board_file):
    content = board_file.read_text(encoding="utf-8")
    sections = {}
    current = None
    for line in content.splitlines():
        heading = re.match(r"^## (.+?)\\s*$", line)
        if heading:
            current = heading.group(1)
            sections[current] = []
        elif current is not None:
            sections[current].append(line)
    return sections


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tasks-file", type=Path, default=ROOT / "tasks.json")
    parser.add_argument("--board-file", type=Path, default=ROOT / "KANBAN.md")
    args = parser.parse_args()
    tasks_file = args.tasks_file
    board_file = args.board_file

    try:
        data = json.loads(tasks_file.read_text(encoding="utf-8"))
        sections = read_board_sections(board_file)
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: cannot read valid task/board files: {exc}")
        return 1

    errors = []
    tasks = data.get("tasks") if isinstance(data, dict) else None
    if not isinstance(tasks, list):
        print("ERROR: tasks must be a JSON array")
        return 1

    seen = set()
    for index, task in enumerate(tasks):
        where = f"tasks[{index}]"
        if not isinstance(task, dict):
            errors.append(f"{where} must be an object")
            continue

        missing = REQUIRED - task.keys()
        if missing:
            errors.append(f"{where} missing fields: {', '.join(sorted(missing))}")
            continue

        task_id = task["id"]
        if not isinstance(task_id, str) or not task_id.strip():
            errors.append(f"{where}.id must be a non-empty string")
            continue
        if task_id in seen:
            errors.append(f"duplicate task id: {task_id}")
        seen.add(task_id)

        status = task["status"]
        if status not in STATUSES:
            errors.append(f"{task_id}: invalid status {status!r}")
            continue
        if not isinstance(task["acceptance_criteria"], list) or not task["acceptance_criteria"]:
            errors.append(f"{task_id}: acceptance_criteria must be a non-empty list")
        if not isinstance(task["evidence"], list):
            errors.append(f"{task_id}: evidence must be a list")
        if not isinstance(task["requires_final_test"], bool):
            errors.append(f"{task_id}: requires_final_test must be true or false")

        if status == "failed":
            if not task.get("failure_report"):
                errors.append(f"{task_id}: failed task needs failure_report")
            if task.get("next_owner") != "Project Manager":
                errors.append(f"{task_id}: failed task next_owner must be Project Manager")

        if status == "done" and task["requires_final_test"]:
            final_test = task.get("final_test")
            if not isinstance(final_test, dict) or final_test.get("result") != "PASS" or not final_test.get("report"):
                errors.append(f"{task_id}: done task requires a Final Testing PASS report")

        section_name = BOARD_SECTIONS[status]
        if section_name not in sections:
            errors.append(f"{task_id}: KANBAN.md is missing the '{section_name}' section")
            continue
        occurrences = []
        for name, lines in sections.items():
            if any(re.search(r"\\*\\*" + re.escape(task_id) + r"\\s+—", line) for line in lines):
                occurrences.append(name)
        if occurrences != [section_name]:
            errors.append(
                f"{task_id}: expected exactly once under '{section_name}', "
                f"found under {occurrences or 'no board section'}"
            )

    board_ids = []
    for lines in sections.values():
        for line in lines:
            match = re.search(r"\\*\\*(MEM-\\d+)\\s+—", line)
            if match:
                board_ids.append(match.group(1))
    if len(board_ids) != len(set(board_ids)):
        errors.append("KANBAN.md contains duplicate task entries")
    unknown = sorted(set(board_ids) - seen)
    missing_from_board = sorted(seen - set(board_ids))
    if unknown:
        errors.append("KANBAN.md contains task IDs missing from tasks.json: " + ", ".join(unknown))
    if missing_from_board:
        errors.append("tasks.json tasks missing from KANBAN.md: " + ", ".join(missing_from_board))

    if errors:
        print("MEMORY task/board validation FAILED:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"MEMORY task/board validation PASSED: {len(tasks)} tasks, {len(seen)} unique IDs.")
    print("Task structure, Kanban status placement, and failure/final-test gates are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
