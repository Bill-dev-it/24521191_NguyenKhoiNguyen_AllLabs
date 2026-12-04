# Lab05 — Sprint 1 Requirements

## Evidence Dashboard Shell: Pure Reducer, Split Context & Zero-Effect Pagination

> **Scope:** Exercise 0.1 + Exercise 0.2, integrated frontend checkpoint.  
> **Source slide names:** "Sprint 1: #JusticeForHimassTanVuu Evidence Dashboard Shell" (PDF page 9), Exercise 0.1 (p. 7), Exercise 0.2 (p. 8), Sprint 1 Code Contract (p. 22).  
> **Course timebox:** approximately 40–75 minutes in the instructor's 180-minute lab schedule; timebox is a course planning target, not a completion assertion.  
> **Status:** IMPLEMENTATION REPORTED / AUTOMATED TESTS REPORTED PASS; React Profiler and final Git evidence pending verification.

## 1. Purpose, boundary and learning outcomes

The Sprint integrates two independently developed Exercise features into a single working **Evidence Dashboard Shell**. The teaching goals are clear separation between readable state and action dispatch, a pure reducer, derived pagination without effect-driven synchronization, and responsive evidence cards. This is a frontend-only sprint, using **illustrative records** to teach architecture; actual video playback and database endorsements belong in Sprint 2.

The slide frames the UI as a technical evidence archive involving players Himass and TanVuu. The story is an exercise scenario, not a fact-checked adjudication of any player, sanctions or public claims. Keep labels neutral and make sample data unambiguous.

## 2. Inputs, outputs and integration architecture

### Prerequisites

- Lab04 Exercise 1.3 routes `/people`, `/people/:id`, `/validation` remain functional in the inherited frontend.
- React 19, Vite 8, JavaScript/JSX, ESLint; the actual installed versions live in each Exercise's `package.json`.
- Ex0.1: `appReducer`, `AppProvider`, `AppStateContext`, `AppDispatchContext`, custom hooks, `ThemeToggle`, `StateControls`.
- Ex0.2: `EVIDENCE_CLIPS` (14 sample objects), `selectEvidencePage`, `EvidenceCard`, `EvidenceGrid`, responsive CSS container.
- No database or network request required for this sprint.

### Architecture diagram

```mermaid
flowchart TB
  R["React Router /evidence"] --> P["AppProvider useReducer"]
  P --> S["AppStateContext (state values)"]
  P --> D["AppDispatchContext (stable dispatch)"]
  D --> T["ThemeToggle (dispatch-only)"]
  S --> V["StateControls (subscribes to state)"]
  S --> G["EvidenceGrid (filterTag/page/pageSize)"]
  D --> G
  G --> SEL["Pure selectEvidencePage (filter+slice)"]
  SEL --> C["EvidenceCard with stable _id"]
```

**Core invariant:** A change to `currentPage` must not cause `ThemeToggle` to render because of subscription to AppStateContext. Note that unrelated **parent rerenders, changing props, hot reload or StrictMode** can also cause renders; profile the specific page-change interaction rather than asserting global zero renders.

## 3. Instructor-required deliverables and acceptance criteria

| Requirement ID | Required contract | Acceptance test | Required evidence | State |
|---|---|---|---|---|
| S1-REQ-01 | Pure `appReducer(state,action)` with supported actions and no side effects | 5 reducer tests; prior state unchanged | Unit test output and code review | **Reported PASS** (Ex0.1) |
| S1-REQ-02 | Separate `AppStateContext` and `AppDispatchContext` | ThemeToggle imports dispatch hook only | Source/profiler screenshots | Source reported; profiler PENDING |
| S1-REQ-03 | DOM theme synchronization outside reducer | Inspect `document.documentElement.dataset.theme` after toggle | Browser screenshot/Console | Observed theme state screenshot |
| S1-REQ-04 | Derived, zero-effect pagination | No secondary `useEffect` storing sliced list | Source search/selector tests | **Reported PASS** (Ex0.2) |
| S1-REQ-05 | Filter player tags and reset current page | All/Himass/TanVuu filter; page reset when tag changes | Browser evidence | TanVuu page 1 screenshot observed |
| S1-REQ-06 | Stable list keys by clip `_id` | No React list key warnings | React Console | Reported implementation; inspect final Console |
| S1-REQ-07 | Responsive grid via `@container` and appropriate touch targets | 375×812 and desktop widths; buttons ≥44px | Viewport captures | 3-column desktop evidence observed; mobile pending |
| S1-REQ-08 | ThemeToggle does not render on pagination shift | React DevTools Profiler while clicking Next/Previous | Profiler screenshot | PENDING |
| S1-REQ-09 | **At least two authentic atomic Git commits** | `git log --oneline -- <scope>` | Git history | User has shown docs commit; complete log not verified |
| S1-REQ-10 | `TASK_DECOMPOSITION`, `PROJECT_STRUCTURE`, `AI_FAILURE_AUDIT`, `README`, shared rules | Source documentation matches code and tests | File tree/doc review | Files reported; final audit PENDING |

### 3.1 Derived-state mathematical contract

For a filtered list of `N` and positive `pageSize` `k`:

```text
totalPages = max(1, ceil(N / k))
page = min(max(1, currentPage), totalPages)
start = (page - 1) * k
visibleItems = filtered.slice(start, start + k)
```

No `useEffect` should persist `visibleItems` into another state variable; a pure computation or `useMemo` is acceptable. `useMemo` is a performance optimization, not required for correctness.

### 3.2 Deterministic illustrative dataset expectations

| Scenario | Initial state | Expected |
|---|---|---|
| All | 14 items, `pageSize=6` | pages contain 6, 6, 2 items |
| Himass only | 7 items | 2 pages (6 + 1) |
| TanVuu only | 7 items | 2 pages (6 + 1) |
| Invalid/out-of-bounds page | `currentPage=999` | Derived `page` clamped to legal boundary, without mutating input |
| Filter changed | Current page > 1 | Reducer action resets `currentPage` to 1 |
| Page 1, Previous | Page at first boundary | Previous disabled |
| Last page, Next | Page at final boundary | Next disabled |

The observed browser screenshot shows TanVuu selected with `Showing 6 of 7 clips. Page 1 of 2`, demonstrating one case; other checks must be recorded individually.

## 4. Contract-First workflow and milestones

```mermaid
flowchart LR
  C["CONTRACT: state, action, selector, responsive"] --> F["FAIL TEST: red reducer/selector tests"]
  F --> I["IMPLEMENT: contexts, EvidenceGrid, controls"]
  I --> R["REFACTOR: profile, a11y, layout, docs"]
```

| Milestone | Tasks | Definition of done | Status |
|---|---|---|---|
| **S1-M0 Audit** | Read existing Lab04 FormContext, identify monolithic subscription and inherited routes | Inheritance matrix and baseline preserved | Reported |
| **S1-M1 Reducer split** | Pure reducer; separate Context objects/hooks/provider | Tests, immutable state, dispatch-only component | 9/9 tests reported on Ex0.1 |
| **S1-M2 Derived archive** | 14 sample records, selector, filter reducer, EvidenceGrid, CSS | 14/14 tests, no redundant effect | 14/14 tests reported on Ex0.2 |
| **S1-M3 Responsive** | Container widths, 44px controls, keyboard states | Desktop + mobile checks and focus visible | Partial screenshot coverage |
| **S1-M4 Render profile** | Verify ThemeToggle isolation when changing pages | React DevTools Profiler shows no page-shift-triggered render | Pending |
| **S1-M5 Governance** | Scope commits and write audit/README/WBS | ≥2 authentic commits, no extraneous files/secrets | Pending final log check |

## 5. Verification plan and exact commands

Execute from **each Exercise directory independently**:

```powershell
npm install
npm run test
npm run lint
npm run build
npm run dev
```

Record each command, exit code and `package.json` script. Baseline user-reported outcomes: Ex0.1 `9/9` tests; Ex0.2 `14/14` tests, ESLint exit 0, Vite build 48 transformed modules. These do not prove browser behavior by themselves.

### Browser checks

1. `/evidence` loads and old Lab04 routes still work.
2. `Toggle Theme` switches light/dark; theme attribute and visible text agree.
3. Select Evidence, filter All/Himass/TanVuu, navigate three pages and edge boundaries.
4. Device toolbar at 320, 375, 768, 1024 and desktop. Use Console `document.documentElement.scrollWidth <= window.innerWidth` to detect horizontal overflow; note exceptions if a deliberately scrollable child exists.
5. Test only with keyboard: Tab, Shift+Tab, Space, Enter. Verify labels and `aria-pressed` accurately reflect selection.
6. Run React DevTools Profiler: start recording → click Next/Previous **inside EvidenceGrid** → stop → inspect ThemeToggle render entries. Keep screen recording or screenshot with trace context.
7. Ensure a change to `currentPage` doesn't call any network or error-prone effect; inspect source, not just lack of visible network requests.

## 6. Git plan and evidence naming

**Minimum required by slide:** 2 atomic commits for Sprint 1, ideally more when there are independent scopes. Suggested authentic commit scopes:

```text
feat(lab05-ex0.1): implement pure reducer and split context architecture
feat(lab05-ex0.2): add pure evidence pagination and filter reducer
feat(lab05-ex0.2): build accessible responsive evidence dashboard
docs(lab05-ex0.2): document sprint verification and AI audit
```

Do not add fake commits or rewrite history. Inspect current log before deciding which are still needed. `git add` must explicitly scope each relevant Exercise; never stage the whole Lab02 root unintentionally.

Evidence filenames (save only real captures): `evidence/sprint1-test-lint-build.png`, `evidence/sprint1-filter-tanvuu.png`, `evidence/sprint1-mobile-375.png`, `evidence/sprint1-theme-profiler.png`, `evidence/sprint1-git-log.png`.

## 7. Risk register and failure audit

| Risk | Severity | Control | Owner/check |
|---|---|---|---|
| Unstable array index keys | Medium | Use `_id`, Console verification | Ex0.2 |
| Redundant filter state in effect | High | Pure selector unit test/source review | Ex0.2 |
| ThemeToggle subscribed to state | Medium | Split Context, React Profiler | Ex0.1/Sprint 1 |
| CSS fixed 800px width | Medium | Container queries / mobile check | Ex0.2 |
| False esports statements from sample records | High | Explicitly label synthetic/mock data | All contributors |
| Fabricated AI audit incidents | High | Log observed failures only | Documentation |

## 8. Sprint 1 exit gate and handoff

- [ ] Reducer/context/selector integration verified in current workspace.
- [ ] Unit tests/lint/build verified and screenshots retained.
- [ ] Filter/page matrix completed (14 records and boundaries).
- [ ] Accessible desktop/mobile checks completed.
- [ ] Profiler evidence proves no ThemeToggle render attributable to page shift.
- [ ] ≥2 distinct atomic commits verified in actual `git log`.
- [ ] WBS/README/AI audit match current code; no secrets or build artifacts committed.

**Handoff to Sprint 2:** preserve reducer/Context, Evidence tab and route; introduce vertical `ReelsFeed` in Exercise 1.1 and later REST mutation in Exercise 1.2. Do not relabel Sprint 1 demo records as proven video evidence.

## 9. References

- Course slide deck: *Lab 5 Web.pdf*, PDF pp. 7–9, 22; governance pp. 3, 6, 18.
- [`Lab05_Exercise_0_1/TASK_DECOMPOSITION.md`](Lab05_Exercise_0_1/TASK_DECOMPOSITION.md)
- [`Lab05_Exercise_0_2/TASK_DECOMPOSITION.md`](Lab05_Exercise_0_2/TASK_DECOMPOSITION.md)
- [`project-rules.md`](project-rules.md)
- React: https://react.dev/learn/scaling-up-with-reducer-and-context
