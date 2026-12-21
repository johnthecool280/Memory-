# MEMORY — DUN Project Command Center

A shared project brain and Kanban workspace for DUN. It helps the user and authorized AI tools share project context, coordinate specialist work, track tasks, and preserve decisions while reducing repeated explanations.

## Live dashboard
Open the [MEMORY live board](https://johnthecool280.github.io/Memory-/) on your phone. It refreshes visible task data and GitHub activity while a page is open. A GitHub Actions sync is scheduled every 15 minutes after activation and reconciles linked PRs, archives completed tasks, and records source timestamps.

## Start here
1. Read [OVERDRIVE](OVERDRIVE.md) when the owner activates the maximum-rigor workflow.
2. Read [Project Memory](PROJECT_MEMORY.md) for project context and rules.
3. Read [AI and Specialist Instructions](AGENT_INSTRUCTIONS.md) before claiming or doing work.
4. Read [Specialist Workflow](SPECIALISTS.md) for roles and the mandatory failure loop.
5. Check the [Kanban Board](KANBAN.md) and [machine-readable tasks](tasks.json).
6. Use the templates in [reports/templates](reports/templates/) for handoffs and test reports.
7. Record meaningful decisions and changes in the [Changelog](CHANGELOG.md).

## OVERDRIVE workflow

When the owner types **OVERDRIVE**, follow [`OVERDRIVE.md`](OVERDRIVE.md): inspect context, decompose work, challenge the plan from relevant specialist perspectives, implement in controlled work packages, run the verification ladder, adversarially review the diff, and report exact evidence. Parallel role lanes are not proof of independent agents.

## Specialist pipeline

```text
Project Manager
  ├─ 3D Creator → Polisher ─┐
  ├─ Coding Specialist ─────┼→ Integration → Final Testing
  └─ Testing Specialist ────┘                    |
                                      PASS → DUN ZIP
                                      FAIL → report exact issue
                                               to Project Manager
                                               → reassign and repeat
```

## Automated checks
GitHub Actions runs [the task validator](scripts/validate_tasks.py) when task data, `KANBAN.md`, or the validator changes. It checks required task fields, unique IDs, allowed statuses, failure routing, Final Testing evidence gates, and verifies that every task appears exactly once under the matching Kanban status.

## Automated GitHub synchronization

- `sync-github.yml` polls MEMORY and DUN every 15 minutes.
- Linked PRs are checked for open, merged, and closed-without-merge states.
- A merged PR moves a task with a required final test to `final_testing` unless a PASS report is already recorded.
- Tasks that satisfy their completion gate are archived, removed from the active board, and their linked task Issues are closed as completed.
- If required GitHub reads fail, the sync fails closed and does not archive tasks or close issues.
- `sync-status.json` records source commit, automated-check, and deployment evidence. `dashboard-data.json` is refreshed by the authenticated sync and supplies issues, open pull requests, recent commits, and workflow runs to the dashboard. Browser read views use this static snapshot rather than repeatedly polling GitHub's API.
- The sync uses the workflow's short-lived `GITHUB_TOKEN`; no personal token is stored in the dashboard.

## Repositories
- **MEMORY (this repository):** project context, tasks, decisions, workflow, reports.
- **DUN app:** https://github.com/johnthecool280/Mp3

Keep these repositories separate. Do not put secrets, passwords, API keys, or access tokens in MEMORY.

## Important
The specialist roles are a coordination process, not proof that separate AI agents are running. GitHub Actions validates repository data and synchronizes linked GitHub status; it does not launch specialist agents or automatically fix DUN code. A merged PR is not proof of Final Testing PASS. Completed tasks are moved to `archive/tasks-archive.json`, preserving their history and evidence. The dashboard deployment workflow is manual-only (`workflow_dispatch`) so merging code does not publish the dashboard without an owner-triggered deployment. Never claim work or tests are complete without evidence.
