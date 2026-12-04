# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 0.2

> Project: `24521191_NguyenKhoiNguyen_Lab5_Ex/Lab05_Exercise_0_2`  
> Scope: **Exercise 0.2 — Zero-Effect Pagination & Container Queries**; integrate with Lab05 Exercise 0.1 for Sprint 1.  
> Evidence source: *Lab 5 Web.pdf*, slides 8–9 and 22 (PDF pages 8–9, 22).  
> **Status: PLANNED — update only after running on the user's machine.**

## 1. Strict 4-Stage Contract-First Loop

```mermaid
flowchart LR
    A["1 CONTRACT\nEvidenceClip, filter, page & selector"] --> B["2 FAIL TEST\nDerived page tests before implementation"]
    B --> C["3 IMPLEMENT\nPure selector, reducer, EvidenceGrid"]
    C --> D["4 REFACTOR\nContainer queries, A11y & Profiler"]
```

- **CONTRACT** — Define stable `_id`, `tag`, `title`, `stage`, `fps`, `currentPage`, `pageSize`, filter controls and `selectEvidencePage()` return shape.
- **FAIL TEST** — Add pagination tests, run once before implementing selector and save output if genuinely observed.
- **IMPLEMENT** — Reuse Split Context, add deterministic sample data, pure `SET_FILTER_TAG`, `EvidenceCard`, `EvidenceGrid` and connected navigation.
- **REFACTOR** — Verify no derived pagination `useEffect`, valid stable keys, container-based responsive behavior, 44px controls and existing Lab04 routes.

## 2. Inheritance / Change Matrix

| Source | What to reuse | Decision | Reason |
|---|---|---|---|
| Lab04 Exercise 1.3 | `/people`, `/people/:id`, `/validation` | PRESERVE | Regression protection |
| Lab05 Exercise 0.1 | AppProvider, AppStateContext, AppDispatchContext, ThemeToggle | REUSE | Stable dispatch-only consumer |
| Lab05 Exercise 0.1 | `appReducer`, `StateControls`, `EvidenceShell` | EXTEND | Tag filtering and paginated evidence views |
| Lab05 Exercise 0.2 | `evidenceClips.js`, `selectEvidencePage.js`, `EvidenceCard`, `EvidenceGrid` | NEW | Zero-effect derived UI |

## 3. Milestones

### M0 — Baseline & Contract
| ID | Task | Files | Acceptance | Status |
|---|---|---|---|:---:|
| EX0.2-M0.1 | Copy committed Exercise 0.1 source without `node_modules` / `dist` | existing JSX, package config | Existing routes preserved; install succeeds | [ ] |
| EX0.2-M0.2 | Declare deterministic sample clip schema and disclosure | `src/data/evidenceClips.js` | `_id` stable; sample metadata clearly labeled, not real evidence | [ ] |
| EX0.2-M0.3 | Write tests before selector implementation | `tests/evidencePagination.test.mjs` | Failing run saved **if actually performed** | [ ] |

### M1 — Pure Pagination & Reducer
| ID | Task | Files | Acceptance | Status |
|---|---|---|---|:---:|
| EX0.2-M1.1 | Implement page derivation, filtering, clamping | `src/state/selectEvidencePage.js` | No effect/state syncing; page-size contract holds | [ ] |
| EX0.2-M1.2 | Add reducer's validated SET_FILTER_TAG | `src/state/appReducer.js` | Filter resets page to 1; reducer remains pure | [ ] |
| EX0.2-M1.3 | Keep 0.1 regression tests green | `tests/*.mjs` | `npm run test` all pass | [ ] |

### M2 — Responsive UI Shell
| ID | Task | Files | Acceptance | Status |
|---|---|---|---|:---:|
| EX0.2-M2.1 | Build semantic clip card | `src/components/lab5/EvidenceCard.jsx` | Stable `_id` on lists, readable metadata | [ ] |
| EX0.2-M2.2 | Implement EvidenceGrid filters/pagination | `src/components/lab5/EvidenceGrid.jsx` | Derived selector during render (`useMemo` optional optimization) | [ ] |
| EX0.2-M2.3 | Replace demo unlimited pager with real paginated view | `StateControls.jsx`, `EvidenceShell.jsx` | Disabled edge buttons, correct empty state | [ ] |
| EX0.2-M2.4 | Add CSS container queries and accessible touch targets | `src/lab5.css` | No fixed 800px width, >=44px button min-height, 375px–desktop | [ ] |

### M3 — Sprint 1 Verification
| ID | Task | Evidence | Acceptance | Status |
|---|---|---|---|:---:|
| EX0.2-M3.1 | Tests, lint and build | Terminal screenshot | All pass without warnings | [ ] |
| EX0.2-M3.2 | Inspect visible records and page boundaries | Browser screenshot | 6 + 6 + 2 items for 14 demo records; changing filter resets page | [ ] |
| EX0.2-M3.3 | React Profiler check of `ThemeToggle` | Profiler screenshot | No ThemeToggle render attributable to page shift | [ ] |
| EX0.2-M3.4 | Check WCAG-oriented controls and responsive viewports | Accessibility and responsive screenshots | Keyboard focus visible; labels; no horizontal overflow | [ ] |
| EX0.2-M3.5 | Commit scoped changes | `git log --oneline` | Sprint 1 has >=2 authentic atomic commits across Ex0.1 + Ex0.2 | [ ] |

## 4. Acceptance Contract

- No secondary `useEffect` copying filtered/sliced clips to `useState`.
- `totalPages` and `visibleItems` derived from `evidenceList`, `filterTag`, `currentPage`, `pageSize`.
- Stable React keys from `clip._id`.
- CSS `@container` adapts cards to container width; `100dvh` and `>=44px` touch controls.
- Dispatch-only `ThemeToggle` isolated from page change; verify with React DevTools Profiler rather than asserting a score.
- No factual claims about public individuals from synthetic lab records.
- No `node_modules`, `dist`, `.env` or secrets committed.

## 5. Git Scope (suggested)

1. `feat(lab05-ex0.2): add pure evidence pagination and filter reducer`
2. `feat(lab05-ex0.2): build accessible responsive evidence dashboard`
3. `docs(lab05-ex0.2): document sprint verification and AI audit`

For each commit: `git status --short` → stage explicit paths → `git diff --cached --check` → inspect diff → commit. Do not fabricate completed checks or Git history.
