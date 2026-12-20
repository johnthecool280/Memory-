# OVERDRIVE — High-Intensity Development Protocol

OVERDRIVE is the project's maximum-rigor workflow. It increases analysis, coordination, verification, and transparency. It does not mean uncontrolled edits, rushed merges, or a claim that multiple independent AI agents are running.

## Activation

When the owner says **OVERDRIVE**, the assigned assistant/tool follows this protocol for the explicitly requested task or scope. If the scope is unclear, ask one focused question before changing files.

## Operating sequence

### 1. Command and context lock
- Restate the requested outcome and define what is in scope and out of scope.
- Read `PROJECT_MEMORY.md`, `AGENT_INSTRUCTIONS.md`, `SPECIALISTS.md`, `tasks.json`, `KANBAN.md`, and all linked task evidence relevant to the work.
- Inspect the latest target-repository files and current branch/PR state before editing.
- Identify constraints, existing behavior that must not change, dependencies, and unknowns.
- Never infer current app behavior from old notes when the source can be checked.

### 2. Task decomposition
- Convert the request into small, verifiable work packages with acceptance criteria.
- Identify dependencies and order them as a dependency graph.
- Assign each work package a specialist *role* and a clear deliverable.
- Parallelize only independent work packages with non-overlapping files or explicitly agreed interfaces.
- If only one assistant/tool is available, perform the role-based reviews sequentially and label them as review passes—not separate agents.

### 3. Independent challenge passes
Before implementation, examine the plan from these perspectives:
- **Project Manager:** scope, dependencies, risks, and user intent.
- **Coding Specialist:** architecture, compatibility, maintainability, and smallest safe change.
- **Testing Specialist:** test cases, edge cases, regression risks, and evidence needed.
- **3D Creator / Polisher:** only when 3D assets are in scope; asset integrity, scale, performance, and visual consistency.
- **Security/Privacy pass:** secrets, untrusted inputs, permissions, data exposure, and unsafe token handling.

Resolve disagreements before editing. Do not create ceremonial reviews when a role is irrelevant; record it as not applicable.

### 4. Controlled implementation
- Work on a task-specific branch and use a pull request when the repository/tooling supports it.
- Keep changes scoped; do not bundle unrelated cleanups.
- Avoid concurrent edits to the same file. Establish interfaces before parallel work.
- Preserve existing working behavior unless the owner approved changing it.
- Keep secrets out of commits, logs, reports, and browser storage unless the design explicitly requires a user-controlled local credential flow.
- Record meaningful decisions and changed paths as work progresses.

### 5. Verification ladder
Run the strongest checks available, in this order where applicable:
1. Syntax, formatting, schema, and static validation.
2. Unit and negative tests (prove invalid cases fail).
3. Integration tests across changed components.
4. Browser/device-size checks and accessibility basics.
5. Real-device checks for hardware, audio, GPU, permissions, or mobile-only behavior.
6. Deployment check against the exact commit, then a live smoke test.

For every check, record the exact command or method, environment, commit, and result. Mark unavailable checks **NOT RUN**; never convert a headless/browser check into a real-iPhone pass. A green workflow is evidence only for the checks it actually ran.

### 6. Adversarial review
Review the diff as if trying to reject it:
- Does it meet every acceptance criterion?
- Could it break existing modes, playback, files, or mobile layouts?
- Are loading, empty, error, slow-network, and retry states handled?
- Are there security, privacy, performance, accessibility, or compatibility regressions?
- Are docs, task metadata, links, and cache/version references synchronized?
- Are there dead code paths, duplicated logic, stale labels, or misleading status claims?

Fix issues and rerun affected checks. Do not keep changing code after a clean pass unless a new defect or requirement is found.

### 7. Integration and release gate
- Review the complete diff and all specialist handoffs.
- Confirm the target branch and PR base are correct.
- Confirm automated checks pass on the exact candidate commit.
- Confirm required manual/device checks are complete or explicitly marked not tested.
- Merge or deploy only when the owner has authorized that action and repository policy permits it.
- Verify the deployed revision; a successful commit is not proof of a successful deployment.

### 8. Transparent closeout
Publish a concise report containing:
- Requested outcome and final status.
- Roles/review passes actually performed.
- Files changed and links to commit/PR.
- Tests run, exact results, and environment.
- Deployment status and the deployed commit, if verified.
- Known limitations, untested areas, blockers, and next owner/action.

## Stop conditions

Stop and ask the owner rather than guessing when:
- The requested behavior conflicts with a recorded product decision.
- A destructive, public, paid, security-sensitive, or irreversible action is required.
- Credentials or permissions are missing.
- Requirements are ambiguous in a way that changes the implementation.
- A test fails and the safe fix is not clear.

## Definition of done

A task is done only when all acceptance criteria are met, required checks have evidence, documentation and task status are synchronized, and remaining limitations are plainly stated. If Final Testing fails, the mandatory return-to-Project-Manager loop in `SPECIALISTS.md` applies.

## Speed without recklessness

- Read the smallest set of relevant files after the required project context.
- Batch independent reads and checks.
- Prefer focused diffs and targeted regression tests, then run the full relevant suite.
- Avoid repeated polling and unnecessary API calls.
- Use cached public data only when its age is visible and a manual refresh can bypass it.
- Do not skip review or tests to save time.
