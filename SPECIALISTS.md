# DUN Specialist Workflow

For high-rigor work activated by the owner with the word **OVERDRIVE**, follow [`OVERDRIVE.md`](OVERDRIVE.md). The protocol adds structured decomposition, independent role-based challenge passes, safe parallelism, a verification ladder, adversarial review, and evidence-based closeout. Specialist roles remain a coordination model; do not claim separate agents are running unless they actually are.

## Mandatory pipeline

```text
                         PROJECT MANAGER
                                |
                       Assigns specialist work
                                |
              +-----------------+-----------------+
              |                 |                 |
          3D CREATOR       CODING SPECIALIST   TESTING SPECIALIST
              |                 |                 |
           POLISHER             +-----------------+
              |                           |
              +-------------+-------------+
                            |
                       INTEGRATION
                            |
                       FINAL TESTING
                            |
                     +------+------+
                     |             |
                    PASS          FAIL
                     |             |
                  DUN ZIP     FAILURE REPORT
                                   |
                           BACK TO PROJECT
                               MANAGER
                                   |
                         Diagnose and reassign
                         to the correct specialist
                                   |
                         Specialist fixes the issue
                                   |
                         Required review/testing
                                   |
                             INTEGRATION
                                   |
                            FINAL TESTING
                                   |
                         Repeat until PASS
```

**A failed final test always returns to the Project Manager first.** It must never jump directly from Final Testing to a specialist and must never be marked Done or packaged as a DUN ZIP while failing.

## Roles and responsibilities

### 1. Project Manager
- Owns the overall plan, task board, priorities, dependencies, and handoffs.
- Assigns each task to the appropriate specialist role.
- Receives every failed Final Testing report as the mandatory return point.
- Reviews the evidence, identifies the likely responsible workstream, creates or reopens the fix task, and assigns it.
- Tracks the fix through review, integration, and another Final Testing pass.

### 2. 3D Creator
- Creates or improves 3D geometry and models.
- Delivers organized assets with clear names and formats.
- Documents scale, orientation, dependencies, and limitations.
- Hands model work to the Polisher.

### 3. Coding Specialist
- Implements application code, interactions, animation, audio behavior, synchronization, and technical integration as assigned.
- Preserves existing working behavior unless a change is explicitly requested.
- Documents files changed and checks performed.

### 4. Testing Specialist
- Tests individual features and specialist deliverables.
- Reports reproducible issues with steps, expected behavior, actual behavior, device/browser context, and evidence when available.
- Does not mark a feature as passed without checking it.

### 5. Polisher
- Refines approved 3D assets, materials, textures, lighting, and visual consistency.
- Preserves the creator's intended design and reports structural changes.
- Hands polished assets to Integration.

### 6. Integration
- Combines approved code and assets.
- Checks paths, dependencies, compatibility, and interactions between components.
- Records exactly what was integrated and what still needs testing.
- Sends the integrated build to Final Testing.

### 7. Final Testing
- Tests the integrated deliverable against its acceptance criteria.
- **PASS:** records evidence and authorizes DUN ZIP packaging.
- **FAIL:** creates a failure report and sends it to the Project Manager. Include the exact problem, reproduction steps, expected vs. actual result, affected area/files if known, environment, and evidence.
- After a fix, retest the newly integrated build. Repeat the return loop until the acceptance criteria pass.

## Required failed-test procedure

1. Final Testing marks the task **Failed** and creates a report using `reports/templates/TEST_REPORT.md`.
2. Final Testing routes the report to **Project Manager**. This is mandatory even when the likely cause is obvious.
3. Project Manager reviews the report and reassigns the fix to 3D Creator, Coding Specialist, Testing Specialist, Polisher, or Integration as appropriate.
4. The receiving specialist completes the fix and submits a handoff using `reports/templates/HANDOFF.md`.
5. Project Manager moves the task through the required review and Integration stages.
6. Final Testing retests and records a new result.
7. Only a recorded PASS can move the deliverable to Done and allow DUN ZIP packaging.

## Task status and gate rules

Use these statuses in the machine-readable task file:
- `backlog`
- `todo`
- `in_progress`
- `review`
- `integration`
- `final_testing`
- `failed`
- `blocked`
- `done`

Gate rules:
- `failed` requires a failure report and `next_owner: "Project Manager"`.
- A failed task cannot move directly to `done` or ZIP packaging.
- A fix must be reassigned by the Project Manager and pass through the necessary review/integration steps.
- `done` requires Final Testing PASS evidence and acceptance criteria met.
- If a check was not performed, record it as not tested; never infer a pass.

## Rules for all specialists and tools
- Work packages may run in parallel only when they are independent and do not edit the same files; otherwise sequence them or agree interfaces first.
- Every handoff names the exact commit/build, changed paths, checks actually run, known risks, and the receiving role's next action.
- Integration reviews the complete combined diff, not just individual handoffs.
- Final Testing distinguishes automated, browser, and real-device evidence and records untested areas plainly.
- Read `PROJECT_MEMORY.md`, this file, and the assigned task before starting.
- These roles define a workflow; they do not prove independent AI agents are running. Do not claim an agent performed work unless an available tool/person actually did it.
- Never claim work or tests are complete without evidence.
- Keep changes scoped to the assigned task.
- Do not commit secrets or credentials.
- Update task status and provide a handoff report before finishing.
