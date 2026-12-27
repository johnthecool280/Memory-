# DUN Kanban Board

This is the human-readable view. The machine-readable source is [tasks.json](tasks.json). The [live mobile dashboard](https://johnthecool280.github.io/Memory-/) refreshes task data, open Issues, and pull requests automatically.

Follow [AI and Specialist Instructions](AGENT_INSTRUCTIONS.md) before claiming or updating work.

## Backlog
_No tasks currently in this stage._

## To Do
_No tasks currently in this stage._

## In Progress
_No tasks currently in this stage._

## Review
_No tasks currently in this stage._

## Integration
_No tasks currently in this stage._

## Final Testing
- [ ] **MEM-019 — DUN homepage redesign (project)** — Project Manager · High
- [ ] **MEM-020 — Bug fix: homepage swipe glitch (player pops open) and existing playlists missing on homepage** — Coding Specialist · High · [Pull request](https://github.com/johnthecool280/Mp3/pull/12) · [Handoff report](reports/MEM-020-home-glitches-handoff.md)
- [ ] **MEM-021 — Bug fix: Content mode swipe from homepage, duplicated page on swipe right, hide idle pages** — Coding Specialist · High · [Pull request](https://github.com/johnthecool280/Mp3/pull/13) · [Handoff report](reports/MEM-021-swipe-pages-handoff.md)
- [ ] **MEM-022 — Bug fix: remove the edge touch guard that blocked taps near the screen edges** — Coding Specialist · High · [Pull request](https://github.com/johnthecool280/Mp3/pull/14) · [Handoff report](reports/MEM-022-remove-edge-guard-handoff.md)
- [ ] **MEM-023 — Background and wallpaper system: Theme row, Wallpapers panel (Normal / Flow), custom image** — Coding Specialist · High · [Pull request](https://github.com/johnthecool280/Mp3/pull/15) · Review. Headless tests only; real iPhone NOT RUN.
- [ ] **MEM-024 — Bug fix: first Recently played card cannot be tapped near the left screen edge (iPhone)** — Coding Specialist · High · [Pull request](https://github.com/johnthecool280/Mp3/pull/16) · Review. Cause inferred (iOS edge swipe); real iPhone NOT RUN.

## Failed — Return to Project Manager
> **Mandatory failure loop:** Final Testing writes a failure report and returns the task to Project Manager first. The Project Manager diagnoses and reassigns it. The specialist fixes it, then review/integration and Final Testing repeat. A failed task cannot be marked Done or packaged as a DUN ZIP.

## Blocked
_No tasks currently in this stage._

## Done
MEM-017 — Minor Bugs project — MIN-001–004 owner-confirmed PASS.
MEM-007, MEM-008, MEM-011, MEM-014, MEM-015, MEM-016, MEM-018 — owner-confirmed complete on 2026-12-23; archived with evidence in [reports/OWNER-CONFIRMED-COMPLETION-2026-12-23.md](reports/OWNER-CONFIRMED-COMPLETION-2026-12-23.md).
Historical completed tasks are retained in [archive/tasks-archive.json](archive/tasks-archive.json).
_No completed tasks in the active board. 18 historical task(s) are retained in [archive/tasks-archive.json](archive/tasks-archive.json)._

## Working rules
- Update tasks.json and this board together.
- Use GitHub Issues for task discussion, ownership notes, and handoffs.
- Use pull requests for proposed repository changes; link the PR from the task.
- Do not mark a task Done if it requires Final Testing without a linked PASS report.
- AI roles are a coordination model, not proof that separate agents are running.
