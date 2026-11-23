# AI Failure Audit — Lab04 Exercise 1.1: Performance & Resiliency Architectural Upgrades

**Project:** `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_1`  
**Stack:** React 19, Vite 8, JavaScript/JSX, ESLint, CSS  
**Audit scope:** Assistant-generated guidance and the lazy-loaded `PersonDetail` implementation for Exercise 1.1 only.  
**Last evidence review:** 2026-11-23. **Git commit status:** not committed at the time of this report.

> **Evidence policy.** The audit separates **Observed AI-guidance problems**, **Confirmed code failures**, **Potential failure modes**, and **Pending verification**. Do not rename an anticipated risk as an observed defect or insert invented stack traces, timestamps, commits or test scores. This document is a working audit to update when reproducible code errors are discovered.

---

## 1. Project Context & Inheritance

- **Exercise 1.1 (current):** Component-level code splitting with `React.lazy()`, `<Suspense>` and an accessible `PersonSkeleton` fallback.
- **Lab03 inheritance:** `SMART_PEOPLE` data from `Lab03_Exercise_2/src/data/scientists.js`. Records have stable `id`, `name`, `age` and `iq` fields.
- **Exercise 1.2 (future):** React Router v7 and `/people/:id` master-detail routing, potentially reusing `PersonDetail` and the skeleton after adapting data flow.
- **Exercise 1.3 (future):** Context-driven synchronous validation; **not implemented in Exercise 1.1**.

**Companion documents:** [`TASK_DECOMPOSITION.md`](./TASK_DECOMPOSITION.md), [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md), [`../project-rules.md`](../project-rules.md). The cross-lab master standard remains [`Lab03 PROJECT_RULES.md`](../../24521191_NguyenKhoiNguyen_Lab3_Ex/PROJECT_RULES.md).

## 2. Exercise 1.1 Acceptance Contract

1. **Code splitting:** `src/App.jsx` declares `const PersonDetail = lazy(() => import('./components/PersonDetail.jsx'))` at module scope. `PersonDetail.jsx` has a default export.
2. **Suspense fallback:** `<Suspense fallback={<PersonSkeleton />}>` displays a loading view while the dynamic module is unresolved.
3. **Accessibility:** The loading component provides `aria-busy="true"`, `aria-live="polite"`, descriptive loading text, and `aria-hidden="true"` for purely visual placeholders.
4. **Visual stability:** Loaded and loading cards share the `.detail-panel` outer class and `min-height: 280px`. Geometry parity must be **tested**; common `min-height` alone does not establish CLS = 0.
5. **Responsive layout:** Mobile-first single column, with a two-column layout from `@media (min-width: 768px)`; check for text clipping and unwanted horizontal scroll at relevant widths.
6. **Quality gates:** `npm run lint`, `npm run build`, Network/Console inspection, and evidence screenshots.

## 3. Expected vs. Actual Implementation

| Dimension | Expected | Actual from current guidance/screenshots | Verdict |
| :--- | :--- | :--- | :---: |
| Lazy loading | Dynamic `import()` through `React.lazy` | `App.jsx` references `PersonDetail.jsx` lazily; Network reports a separate request initiated by `App.jsx` | **VERIFIED** |
| Production chunk | A distinct `PersonDetail-*.js` asset | Vite build output shows `dist/assets/PersonDetail-BSbXBEFE.js` (~0.87 kB) | **VERIFIED** |
| Suspense | Fallback wired to lazy component | `PersonSkeleton.jsx` is imported and the code provided for `App.jsx` includes the boundary | **SOURCE VERIFIED; LOADING CAPTURE PENDING** |
| Accessibility | Busy/live semantics and accessible loading state | Code for `PersonSkeleton.jsx` includes attributes; accessibility-tree screenshot not yet provided | **PARTIAL** |
| Layout parity | No material unexpected shift at lazy resolution | Both use `.detail-panel` with `min-height: 280px`; CLS measurement not shown | **NOT MEASURED** |
| Responsive | No clipping/overflow from 320px onward | 375px screenshot shows one-column UI; complete reflow/scroll check not captured | **PARTIAL** |
| Code quality | Lint and build pass | Terminal captures show ESLint without displayed errors and Vite build success (21 modules transformed) | **VERIFIED FOR CAPTURED RUN** |
| Browser errors | No unexplained app errors | DevTools error count `1` is visible; error details were not supplied | **PENDING INVESTIGATION** |

## 4. AI Mistakes & Failure Mode Register

### 4.1. Observed AI Guidance Failures

| ID | Classification | What happened | Detection / impact | Actual correction | Evidence / commit |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **EX1.1-AF01** | **OBSERVED — architecture guidance** | The assistant originally proposed a single `Lab04_Exercises` application for all exercises. This did not match the user's Lab02/Lab03 isolation workflow. | User supplied a VS Code Explorer screenshot and explicitly identified the directory-boundary problem. | Corrected to `Lab04_Exercise_1`, `Lab04_Exercise_2`, `Lab04_Exercise_3`, keeping independent exercise projects. | Conversation + Explorer screenshot; **no fix commit yet**. |
| **EX1.1-AF02** | **OBSERVED — verification overclaim** | Earlier guidance treated matching skeleton/detail `min-height` as sufficient for a “zero layout shift” outcome. | No Performance trace or CLS measurement was available to support that claim. | Revised acceptance to “reduces layout-shift risk”; CLS remains unverified until measured. | WBS/audit correction; **no fix commit yet**. |

These are **AI guidance/documentation failures**, **not confirmed runtime defects in the submitted React code**. Do not count them as confirmed AI-generated code bugs when a rubric specifically requires code-level failures.

### 4.2. Code Failure Modes Checked or Awaiting Reproduction

| ID | Classification | Risk / failure condition | Detection procedure | Current status / preventive rule |
| :--- | :--- | :--- | :--- | :--- |
| **EX1.1-R01** | **PREVENTIVE CHECK** | Static import collapses `PersonDetail` into the entry bundle, defeating code splitting. | Inspect `npm run build` output and separate request in Network. | **Avoided in observed build**: separate chunk generated. |
| **EX1.1-R02** | **PREVENTIVE CHECK** | Skeleton omits usable loading semantics or contains noisy decorative content. | Inspect DOM, computed Accessibility tree, and keyboard/screen-reader behavior while loading. | Code contains `aria-busy`, `aria-live`, and `aria-hidden`; **live accessibility inspection pending**. |
| **EX1.1-R03** | **PREVENTIVE CHECK** | Skeleton and final detail card differ in rendered height, producing layout shift. | Performance panel → layout shifts / Web Vitals and element dimensions under throttling. | **Pending**. Do not claim CLS = 0. |
| **EX1.1-R04** | **UNCLASSIFIED OBSERVATION** | Chrome DevTools shows one error indicator in supplied screenshot. | Open Console; record message, source, reproduction and whether app or extension. | **Pending**. Not enough evidence to call this an AI code failure. |
| **EX1.1-R05** | **PREVENTIVE CHECK** | At 320–375px, a long sentence or heading may cause clipping or horizontal overflow. | Inspect horizontal scrolling (`document.documentElement.scrollWidth` vs `clientWidth`), long text and zoom. | **Pending full responsive verification**. |

### 4.3. Confirmed AI-Generated Code Defects

**None has been independently reproduced and documented so far.** If defects appear during Console/Accessibility/responsive inspection, add a new `EX1.1-AFxx` entry with: reproduction → expected → actual → root cause → incorrect code → fix → rerun evidence → exact Git commit hash. Never borrow the teammate's TypeScript `allowJs` issue or artificial 10-second delay: this Exercise 1.1 is JavaScript/JSX and did not use that setup.

## 5. Verification Matrix

| Requirement | Verification method | Observed result | Status |
| :--- | :--- | :--- | :---: |
| ESLint | `npm run lint` | No lint messages shown in supplied terminal capture | **PASS (CAPTURED)** |
| Vite production build | `npm run build` | Build succeeded; Vite 8.3.8; 21 modules transformed | **PASS (CAPTURED)** |
| Separate lazy chunk | Check `dist/assets/` or build output | `PersonDetail-BSbXBEFE.js` emitted | **PASS (CAPTURED)** |
| Network dynamic import | DevTools Network filter `PersonDetail` | `PersonDetail.jsx`, HTTP 200, initiated by `App.jsx` | **PASS (CAPTURED)** |
| 375px presentation | DevTools responsive viewport | One-column People Directory visible | **PARTIAL** |
| Suspense visual fallback | Slow-network screenshot of pending lazy module | No clear fallback screenshot supplied | **PENDING** |
| ARIA attributes | Elements / Accessibility inspection during loading | Source contains attributes; rendered DOM evidence pending | **PENDING** |
| CLS / visual stability | Performance trace with actual layout-shift measurement | No measurement supplied | **PENDING** |
| Console hygiene | Console tab inspection | Red error-count indicator visible; source unknown | **PENDING** |
| Git fix commits | `git log --oneline`, commit-specific review | User stated no `git add`/`git commit` yet | **NOT STARTED** |

## 6. Evidence & Next Audit Actions

Recommended **future filenames**, not existing files:

```text
evidence/
├── 01-mobile-375px.png
├── 02-suspense-loading.png
├── 03-network-persondetail.png
├── 04-production-build-chunk.png
├── 05-lint-success.png
├── 06-console-details.png
└── 07-accessibility-layout-shift.png
```

1. Investigate the visible Console error count; record exact stack/message and fix only if attributable to the application.
2. Capture the active skeleton and check accessibility markup in Elements/Accessibility.
3. Test 320/375/768/1024px overflow and layout shift; update metrics **only after measuring**.
4. Sync this audit with `TASK_DECOMPOSITION.md`, then stage only Exercise 1.1 source and documentation.
5. After each **genuine** fix, record the actual Conventional Commit hash. Do not backfill fake commits or failures.

## 7. Lessons Learned

- A separate `PersonDetail-*.js` artifact is stronger proof of code splitting than observing a development request alone.
- A semantic loading component needs both visual feedback and tested assistive-technology behavior.
- Shared CSS geometry is a useful design constraint but not a measured performance guarantee.
- Coursework architecture and folder boundaries must be aligned with actual repository conventions rather than convenient one-shot scaffolding.
- AI audits should distinguish a **verified defect** from a **prevented risk** or **incorrect assistant claim**.
