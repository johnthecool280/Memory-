# DUN Kanban Board

This is the human-readable view. The machine-readable source is [tasks.json](tasks.json). The [live mobile dashboard](https://johnthecool280.github.io/Memory-/) refreshes task data, open Issues, and pull requests automatically.

Follow [AI and Specialist Instructions](AGENT_INSTRUCTIONS.md) before claiming or updating work.

## Backlog
_No tasks currently in this stage._

## To Do
- [ ] **MEM-019 — DUN homepage redesign (project)** — Project Manager · High

## In Progress
_No tasks currently in this stage._

## Review
_No tasks currently in this stage._

## Integration
_No tasks currently in this stage._

## Final Testing
_No tasks currently in this stage._

## Failed — Return to Project Manager
> **Mandatory failure loop:** Final Testing writes a failure report and returns the task to Project Manager first. The Project Manager diagnoses and reassigns it. The specialist fixes it, then review/integration and Final Testing repeat. A failed task cannot be marked Done or packaged as a DUN ZIP.

## Blocked
_No tasks currently in this stage._

## Done
MEM-017 — Minor Bugs project — MIN-001–004 owner-confirmed PASS.
MEM-007, MEM-008, MEM-011, MEM-014, MEM-015, MEM-016, MEM-018 — owner-confirmed complete on 2026-12-23; archived with evidence in [reports/OWNER-CONFIRMED-COMPLETION-2026-12-23.md](reports/OWNER-CONFIRMED-COMPLETION-2026-12-23.md).
Historical completed tasks are retained in [archive/tasks-archive.json](archive/tasks-archive.json).
- [x] **MEM-012 — Bug Hunt (project): fix the bugs the owner finds on any DUN page** — Project Manager · Medium · owner-confirmed closeout; prior DUN bug-fix work is recorded in [the closeout report](reports/MEM-012-owner-confirmed-closeout-2026-12-23.md).

## Working rules
- Update tasks.json and this board together.
- Use GitHub Issues for task discussion, ownership notes, and handoffs.
- Use pull requests for proposed repository changes; link the PR from the task.
- Do not mark a task Done if it requires Final Testing without a linked PASS report.
- AI roles are a coordination model, not proof that separate agents are running.
