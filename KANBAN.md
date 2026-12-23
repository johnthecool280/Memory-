# DUN Kanban Board

This is the human-readable view. The machine-readable source is [tasks.json](tasks.json). The [live mobile dashboard](https://johnthecool280.github.io/Memory-/) refreshes task data, open Issues, and pull requests automatically.

Follow [AI and Specialist Instructions](AGENT_INSTRUCTIONS.md) before claiming or updating work.

## Backlog
- [ ] **MEM-012 — Bug Hunt (project): fix the bugs the owner finds on any DUN page** — Project Manager · Medium · waits for MEM-011

## To Do
_No tasks currently in this stage._

## In Progress
_No tasks currently in this stage._

## Review
- [ ] **MEM-007 — 3D room intro for DUN content mode** — Coding Specialist · High · [Handoff report](reports/MEM-007-3d-intro-handoff.md)

## Integration
_No tasks currently in this stage._

## Final Testing
- [ ] **MEM-008 — TikTok mode: centre and lower the vinyl, hide .mp3 in the title** — Coding Specialist · Medium · [Handoff report](reports/MEM-008-tiktok-vinyl-handoff.md) · [Mp3 pull request #1](https://github.com/johnthecool280/Mp3/pull/1)
- [ ] **MEM-011 — TikTok mode: move the vinyl, name and title to the middle of the screen** — Coding Specialist · Medium · [Handoff report](reports/MEM-011-tiktok-middle-handoff.md) · [Mp3 pull request #2](https://github.com/johnthecool280/Mp3/pull/2)
- [ ] **MEM-014 — Automate GitHub status sync and dashboard freshness** — Project Manager · High · [Issue #18](https://github.com/johnthecool280/Memory-/issues/18) · [PR #19](https://github.com/johnthecool280/Memory-/pull/19)
- [ ] **MEM-015 — Replace dashboard live GitHub API polling with scheduled snapshot** — Coding Specialist · High · [Issue #20](https://github.com/johnthecool280/Memory-/issues/20) · [PR #21](https://github.com/johnthecool280/Memory-/pull/21)
- [ ] **MEM-016 — Dashboard and workflow upgrade: remove 3D panel, generated board files, merge badges, device checklist, bug form, CI page check** — Coding Specialist · High
- [ ] **MEM-017 — Minor Bugs project: volume gain, mode isolation, lyrics layout, and filename separation** — Project Manager · High · MIN-003 and MIN-004 PASS; MIN-001–002 still need testing · [MIN-003 test report](reports/MIN-003-final-test-pass.md) · [MIN-004 test report](reports/MIN-004-final-test-pass.md) · [Issue #23](https://github.com/johnthecool280/Memory-/issues/23) · [DUN Issue #5](https://github.com/johnthecool280/Mp3/issues/5)
- [ ] **MEM-018 — Bug fix: hide spectrum bars in Content mode when Lyrics are off** — Coding Specialist · Medium · [Pull request](https://github.com/johnthecool280/Mp3/pull/7) · [Handoff report](reports/MEM-018-hide-spectrum-handoff.md)

## Failed — Return to Project Manager
> **Mandatory failure loop:** Final Testing writes a failure report and returns the task to Project Manager first. The Project Manager diagnoses and reassigns it. The specialist fixes it, then review/integration and Final Testing repeat. A failed task cannot be marked Done or packaged as a DUN ZIP.

## Blocked
_No tasks currently in this stage._

## Done
_No completed tasks in the active board. 9 historical task(s) are retained in [archive/tasks-archive.json](archive/tasks-archive.json)._

## Working rules
- Update tasks.json and this board together.
- Use GitHub Issues for task discussion, ownership notes, and handoffs.
- Use pull requests for proposed repository changes; link the PR from the task.
- Do not mark a task Done if it requires Final Testing without a linked PASS report.
- AI roles are a coordination model, not proof that separate agents are running.
