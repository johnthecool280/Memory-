# DUN Kanban Board

This is the human-readable view. The machine-readable source is [tasks.json](tasks.json). The [live mobile dashboard](https://johnthecool280.github.io/Memory-/) refreshes task data, open Issues, and pull requests automatically.

Follow [AI and Specialist Instructions](AGENT_INSTRUCTIONS.md) before claiming or updating work.

## Backlog
- [ ] **MEM-012 — Bug Hunt (project): fix the bugs the owner finds on any DUN page** — Project Manager · Medium · waits for MEM-011

## To Do


## In Progress
- [ ] **MEM-014 — Automate GitHub status sync and dashboard freshness** — Project Manager · High · [Issue #18](https://github.com/johnthecool280/Memory-/issues/18)

## Review
- [ ] **MEM-014 — Automate GitHub status sync and dashboard freshness** — Project Manager · High · [Issue #18](https://github.com/johnthecool280/Memory-/issues/18) · [PR #19](https://github.com/johnthecool280/Memory-/pull/19)
- [ ] **MEM-007 — 3D room intro for DUN content mode** — Coding Specialist · High · [Handoff report](reports/MEM-007-3d-intro-handoff.md)
- [ ] **MEM-008 — TikTok mode: centre and lower the vinyl, hide .mp3 in the title** — Coding Specialist · Medium · [Handoff report](reports/MEM-008-tiktok-vinyl-handoff.md) · [Mp3 pull request #1](https://github.com/johnthecool280/Mp3/pull/1)
- [ ] **MEM-011 — TikTok mode: move the vinyl, name and title to the middle of the screen** — Coding Specialist · Medium · [Handoff report](reports/MEM-011-tiktok-middle-handoff.md) · [Mp3 pull request #2](https://github.com/johnthecool280/Mp3/pull/2)

## Integration
_No tasks currently awaiting integration._

## Final Testing
_No tasks currently in final testing._

## Failed — Return to Project Manager
_No failed tasks currently recorded._

> **Mandatory failure loop:** Final Testing writes a failure report and returns the task to Project Manager first. The Project Manager diagnoses and reassigns it. The specialist fixes it, then review/integration and Final Testing repeat. A failed task cannot be marked Done or packaged as a DUN ZIP.

## Blocked
_No tasks currently blocked._

## Done
- [x] **MEM-010 — Add OVERDRIVE development status and handoff visibility to dashboard** — Project Manager · High · [Dashboard](index.html) · [Implementation report](reports/MEM-010-dashboard-operations-panel.md)
- [x] **MEM-006 — Make over for DUN MP3** — Project Manager · Medium · Scope approved; implementation tracked in MEM-008 and MEM-011
- [x] **MEM-009 — Upgrade shared development workflow with OVERDRIVE protocol** — Project Manager · High · [Workflow protocol](OVERDRIVE.md) · [Upgrade report](reports/MEM-009-overdrive-workflow.md)
- [x] **MEM-003 — Record the first verified DUN project status** — Testing Specialist · High · [Verification report](reports/MEM-003-dun-status-verification.md) · [Issue #2](https://github.com/johnthecool280/Memory-/issues/2) · [Final Testing PASS](https://github.com/johnthecool280/Memory-/actions/runs/50568360400)
- [x] **MEM-001 — Confirm the MEMORY repository structure** — Project Manager · High · [Audit report](reports/MEM-001-structure-audit.md) · [Issue #1](https://github.com/johnthecool280/Memory-/issues/1)
- [x] **MEM-005 — Verify automated task validation in GitHub Actions** — Testing Specialist · High · [Verification report](reports/MEM-005-validator-verification.md) · [Issue #4](https://github.com/johnthecool280/Memory-/issues/4) · [Actions PASS](https://github.com/johnthecool280/Memory-/actions/runs/50559437296)
- [x] **MEM-000 — Create the MEMORY repository foundation** — Project Manager
- [x] **MEM-002 — Establish the specialist handoff template** — Project Manager · [Handoff template](reports/templates/HANDOFF.md)
- [x] **MEM-004 — Maintain structured task data and keep the board synchronized** — Project Manager · High · [Verification report](reports/MEM-004-sync-validation.md) · [Issue #3](https://github.com/johnthecool280/Memory-/issues/3)

## Working rules
- Update tasks.json and this board together.
- Use GitHub Issues for task discussion, ownership notes, and handoffs.
- Use pull requests for proposed repository changes; link the PR from the task.
- Do not mark a task Done if it requires Final Testing without a linked PASS report.
- AI roles are a coordination model, not proof that separate agents are running.
