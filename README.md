# MEMORY — DUN Project Command Center

A shared project brain and Kanban workspace for DUN. It helps the user and authorized AI tools share project context, coordinate specialist work, track tasks, and preserve decisions while reducing repeated explanations.

## Start here
1. Read [Project Memory](PROJECT_MEMORY.md) for project context and rules.
2. Read [Specialist Workflow](SPECIALISTS.md) before taking a task.
3. Check the [Kanban Board](KANBAN.md) and coordinate work through the Project Manager.
4. Use the templates in [reports/templates](reports/templates/) for handoffs and test reports.
5. Record meaningful decisions and changes in the [Changelog](CHANGELOG.md).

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

Final Testing sends a failed result back to the Project Manager, including the exact problem and reproducible evidence. The Project Manager routes the fix to the appropriate specialist.

## Repositories
- **MEMORY (this repository):** project context, tasks, decisions, workflow, reports.
- **DUN app:** https://github.com/johnthecool280/Mp3

Keep these repositories separate. Do not put secrets, passwords, API keys, or access tokens in MEMORY.

## Important
The specialist roles are a coordination process, not proof that separate AI agents are running. Each role's work must be performed and documented by an actually available person or tool. Never claim work or tests are complete without evidence.
