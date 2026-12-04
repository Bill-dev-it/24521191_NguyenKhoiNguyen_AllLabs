# AI Failure Audit — Lab05 Exercise 0.1

> Living document. No AI-generated code defect in this new exercise has been established yet. Do not copy another person's observed failures or fabricate bug evidence.

## 1. Project Context

Lab05 Exercise 0.1 upgrades the Lab04 Context Form Engine architecture to a pure application reducer with distinct state and dispatch contexts. Future Exercise 0.2 adds derived pagination; this document audits only Exercise 0.1.

## 2. Expected vs Actual

| Dimension | Expected | Actual | Verdict |
|---|---|---|---|
| Pure reducer | No mutation, I/O, or `document` operations in reducer | Pending implementation/inspection | PENDING |
| Split Context | Separate State and Dispatch providers | Pending implementation/inspection | PENDING |
| Theme DOM sync | `useEffect` depends solely on `state.theme` | Pending implementation/inspection | PENDING |
| Dispatch-only rendering | ThemeToggle does not subscribe to AppStateContext | Pending Profiler evidence | PENDING |
| Legacy continuity | `/people/:id`, `/validation` preserved | Pending browser verification | PENDING |

## 3. Potential Failure Modes (Not Observed Defects)

| ID | Risk | Detection | Prevention |
|---|---|---|---|
| EX0.1-R01 | `appReducer` directly modifies state or DOM | Frozen state test and source review | Immutable return values, Effect for DOM sync |
| EX0.1-R02 | Context consumers re-render unnecessarily because state and dispatch share a context | Profiler under tab/page updates | Two separate contexts and dispatch-only hook |
| EX0.1-R03 | `class=` used instead of JSX `className` | Lint/build output | JSX-compliant markup |
| EX0.1-R04 | Theme is toggled using an inverted or stale `dataset.theme` value | Compare state and rendered appearance | State is source of truth; `[state.theme]` effect |
| EX0.1-R05 | Refactoring Lab04 unintentionally drops `/validation` or `/people/:id` | Direct navigation regression tests | Add `/evidence` without overwriting existing routes |

## 4. Actual Incident Template

```text
Issue ID:
Classification: Observed / Reproduced test / Potential risk
Original AI suggestion and file:
Reproduction command and output:
Expected vs actual result:
Root cause:
Exact fix:
Post-fix verification:
Actual fix commit:
Lessons learned:
```

## 5. Verification Matrix

| Check | Evidence | Result |
|---|---|---|
| `npm run test` | Not yet supplied | PENDING |
| `npm run lint` | Not yet supplied | PENDING |
| `npm run build` | Not yet supplied | PENDING |
| Theme change and sync | Not yet supplied | PENDING |
| React DevTools Profiler | Not yet supplied | PENDING |
| Lab04 route regression | Not yet supplied | PENDING |
| Git history and scope | Not yet supplied | PENDING |
