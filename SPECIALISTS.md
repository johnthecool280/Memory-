# DUN Specialist Workflow

## Workflow diagram

```text
                    PROJECT MANAGER
                           |
                  Assigns specialist work
                           |
              +------------+------------+
              |            |            |
          3D CREATOR     CODING       TESTING
                         SPECIALIST   SPECIALIST
              |
           POLISHER
              |
              +-------------------------+
                                        |
                                  INTEGRATION
                                        |
                                  FINAL TESTING
                                        |
                                +-------+-------+
                                |               |
                              PASS            FAIL
                                |               |
                             DUN ZIP      Report exact problem,
                                          evidence and reproduction
                                          steps to PROJECT MANAGER
                                                  |
                                          Reassign to the
                                          appropriate specialist
                                                  |
                                          Repeat the workflow
```

## Roles and responsibilities

### 1. Project Manager
- Owns the overall plan and task board.
- Breaks work into clear tasks and assigns the appropriate specialist role.
- Tracks dependencies, priorities, decisions, and handoffs.
- Receives every failed final-test report.
- Reassigns failed work to the appropriate specialist and tracks it through another integration and final-test cycle.

### 2. 3D Creator
- Creates or improves 3D geometry and models.
- Delivers organized assets with clear names and formats.
- Documents scale, orientation, dependencies, and any limitations.
- Hands approved model work to the Polisher.

### 3. Coding Specialist
- Implements application code, interactions, animation, audio behavior, synchronization, and technical integration as assigned.
- Preserves existing working behavior unless a change is explicitly requested.
- Documents files changed and how the work was checked.

### 4. Testing Specialist
- Tests individual features and specialist deliverables.
- Reports reproducible issues with steps, expected behavior, actual behavior, device/browser context, and evidence when available.
- Does not mark a feature as passed without checking it.

### 5. Polisher
- Refines approved 3D assets, materials, textures, lighting, and visual consistency.
- Preserves the creator's intended design and reports any structural changes.
- Hands polished assets to Integration.

### 6. Integration
- Combines approved code and assets.
- Checks paths, dependencies, compatibility, and interactions between components.
- Records exactly what was integrated and what still needs testing.
- Sends the integrated build to Final Testing.

### 7. Final Testing
- Tests the integrated deliverable against its acceptance criteria.
- **PASS:** records evidence and authorizes the DUN ZIP packaging step.
- **FAIL:** writes a precise failure report and sends it all the way back to the Project Manager. The report must identify the observed problem, reproduction steps, expected vs. actual result, affected area/files if known, and evidence. The Project Manager then assigns the fix to the appropriate specialist.
- Final Testing must retest after the fix and reintegration.

## Rules for all specialists and tools
- Read the relevant project memory and task before starting.
- Do not claim independent agents are running unless they actually are. These are role definitions and handoff rules; a person or tool must explicitly perform each role.
- Never claim a test passed without performing it.
- Keep changes scoped to the assigned task.
- Do not commit secrets or credentials.
- Update the Kanban task and provide a handoff report before finishing.
