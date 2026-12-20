#!/usr/bin/env python3
"""Validate MEMORY task data and its workflow safety gates."""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TASKS_FILE = ROOT / "tasks.json"

STATUSES = {
    "backlog", "todo", "in_progress", "review", "integration",
    "final_testing", "failed", "blocked", "done",
}
REQUIRED = {"id", "title", "owner", "status", "priority",
            "acceptance_criteria", "evidence", "requires_final_test"}


def main():
    try:
        data = json.loads(TASKS_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: cannot read valid tasks.json: {exc}")
        return 1

    errors = []
    tasks = data.get("tasks")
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
        elif task_id in seen:
            errors.append(f"duplicate task id: {task_id}")
        else:
            seen.add(task_id)

        if task["status"] not in STATUSES:
            errors.append(f"{task_id}: invalid status {task['status']!r}")
        if not isinstance(task["acceptance_criteria"], list) or not task["acceptance_criteria"]:
            errors.append(f"{task_id}: acceptance_criteria must be a non-empty list")
        if not isinstance(task["evidence"], list):
            errors.append(f"{task_id}: evidence must be a list")
        if not isinstance(task["requires_final_test"], bool):
            errors.append(f"{task_id}: requires_final_test must be true or false")

        if task["status"] == "failed":
            report = task.get("failure_report")
            if not report:
                errors.append(f"{task_id}: failed task needs failure_report")
            if task.get("next_owner") != "Project Manager":
                errors.append(f"{task_id}: failed task next_owner must be Project Manager")

        if task["status"] == "done" and task["requires_final_test"]:
            final_test = task.get("final_test")
            if not isinstance(final_test, dict) or final_test.get("result") != "PASS" or not final_test.get("report"):
                errors.append(f"{task_id}: done task requires a Final Testing PASS report")

    if errors:
        print("MEMORY task validation FAILED:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"MEMORY task validation PASSED: {len(tasks)} tasks, {len(seen)} unique IDs.")
    print("Task structure and failure/final-test gates are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
