# AI Failure Audit — Lab05 Exercise 0.2

> **Integrity rule:** Do not label a hypothetical failure as an observed AI coding error. Update the incident log with errors *actually reproduced* in the user's project, including a genuine fix commit if one exists.

## 1. Project Context

Exercise 0.2 continues Lab05 Exercise 0.1: Split Context and pure `useReducer`, extending the UI with derived pagination and responsive container queries. Contract source: *Lab 5 Web.pdf* slides 8–9 and 22.

## 2. Expected vs Actual (complete after implementation)

| Area | Expected | Actual evidence | Verdict |
|---|---|---|---|
| Derived state | No secondary effect for filtered/sliced arrays | Pending source inspection | PENDING |
| Key stability | React lists keyed by `clip._id` | Pending DOM/source inspection | PENDING |
| Pagination | Exactly 6 records/page with correct last page | Pending browser tests | PENDING |
| Filter/page consistency | Filter resets page to 1 | Pending tests | PENDING |
| Container queries | Adapt when parent *container* changes, not only viewport | Pending responsive check | PENDING |
| Split-context isolation | ThemeToggle does not re-render on page dispatch | Pending React Profiler | PENDING |
| Build/test/lint | Zero failures | Pending local output | PENDING |

## 3. Potential AI Error Modes (not observed)

| ID | Risk | Cause | How to detect | Prevention |
|---|---|---|---|---|
| EX0.2-R01 | Derived array copied into state through effect | Legacy pagination tutorial pattern | Inspect hooks for effect dependencies on list/page | Compute `filtered`, `visibleItems`, `totalPages` during render |
| EX0.2-R02 | `key={index}` | AI list boilerplate | Inspect rendered `.map()` usage | Use stable `_id` |
| EX0.2-R03 | Filter leaves stale currentPage > totalPages | State transition missing reset | Switch filter while on last page | Reset page to 1 and clamp derived page |
| EX0.2-R04 | Rigid width causes mobile overflow | Fixed 800px CSS from legacy examples | 320px/375px responsive check | CSS `@container`, `minmax(0,1fr)` |
| EX0.2-R05 | Fake performance claim | Confuses rendered markup with measured 60fps/CLS | Verify profiler/performance recording | Report observed results only |
| EX0.2-R06 | ThemeToggle redraws on page shift | Component subscribes AppStateContext or parent re-renders | React DevTools Profiler | Consume dispatch only; use `memo` if necessary |

## 4. Observed Incident Log

No observed Exercise 0.2 AI coding errors have been provided yet. Populate after a real incident:

```text
Issue ID:
Status: Observed
AI-generated source and original snippet:
Reproduction steps:
Expected versus actual:
Root cause:
Corrected code contract:
Verification evidence:
Fix commit SHA (real):
Lesson learned:
```

## 5. Verification Matrix

| Check | Evidence | Status |
|---|---|---|
| Red-first test before selector | Screenshot if genuinely run | PENDING |
| `npm run test` | Terminal output | PENDING |
| `npm run lint` | Terminal output | PENDING |
| `npm run build` | Terminal output | PENDING |
| Responsive and keyboard | Screenshots / keyboard walk-through | PENDING |
| React DevTools Profiler | Recording and render reason | PENDING |
| `git log --oneline` | Actual commit list | PENDING |
