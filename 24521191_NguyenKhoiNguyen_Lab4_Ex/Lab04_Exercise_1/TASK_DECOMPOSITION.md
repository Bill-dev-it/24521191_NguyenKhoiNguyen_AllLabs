# Task Decomposition & Contract-First Roadmap — Lab04 Exercise 1.1

**Exercise:** Performance & Resiliency Architectural Upgrades  
**Project:** `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_1`  
**Stack:** React 19 · Vite 8 · JavaScript/JSX · ESLint · CSS  
**Scope:** React.lazy, Suspense, accessible skeleton, mobile-first layout and production code splitting. **No React Router, Context Form or Homework in this exercise.**  
**Governing rules:** Existing `24521191_NguyenKhoiNguyen_Lab3_Ex/PROJECT_RULES.md` (applies to Lab03 and later labs; do not create a conflicting second master rule file).  
**Progress baseline:** Based on source discussed and screenshots supplied on **2026-11-23**. **No `git add` or `git commit` has been performed for Exercise 1.1.**

> **Status convention:** `[x]` = demonstrated by source or screenshot in this conversation; `[ ]` = not yet done or not yet verified. Do not substitute an intended result for actual test evidence. Build output filenames may change between builds.

---

## 1. Mandatory Development Workflow — Strict 4-Stage Contract-First Loop

The engineering workflow follows the Contract → Fail Test → Implement → Refactor model introduced in the Lab04 slides. The **FAIL TEST baseline was not recorded before implementation**; it remains a documentation/verification gap and must not be marked as completed retroactively.

```mermaid
flowchart LR
    C1["[1] CONTRACT<br/>Define PersonDetail data shape,<br/>Skeleton semantics and lazy boundary"] --> C2["[2] FAIL TEST<br/>Baseline checks:<br/>static import / missing fallback<br/>(historical evidence not captured)"]
    C2 --> C3["[3] IMPLEMENT<br/>Build PersonDetail,<br/>PersonSkeleton and<br/>React.lazy + Suspense"]
    C3 --> C4["[4] REFACTOR<br/>Share panel geometry,<br/>mobile-first styling,<br/>lint/build and browser review"]
```

### [1] CONTRACT — Define the real Exercise 1.1 interfaces

- **Source data:** Reuse `SMART_PEOPLE` from Lab03 Exercise 2: `{ id: string, name: string, age: number, iq: number }`. Retain stable record IDs; do not replace the dataset with a different person's sample records.
- **Detail component:** `src/components/PersonDetail.jsx`, default export `PersonDetail({ person })`; show name, ID, age and IQ with semantic `<article>`, `<header>`, `<dl>`, `<dt>` and `<dd>`; provide a fallback when `person` is absent.
- **Loading component:** `src/components/PersonSkeleton.jsx`, default export; render a labeled loading region with `aria-busy="true"` and `aria-live="polite"`; decorative skeleton lines use `aria-hidden="true"`.
- **Lazy boundary:** `const PersonDetail = lazy(() => import('./components/PersonDetail.jsx'))` and `<Suspense fallback={<PersonSkeleton />}>` in `src/App.jsx`.
- **Visual/layout contract:** Both loading and loaded views share `.detail-panel`, with the current baseline of `min-height: 280px`, `padding: 1.5rem` and `border-radius: 1rem`. These styles reduce layout-shift risk; they do **not** prove CLS = 0.
- **Responsive contract:** Base layout is one column on mobile; progressively enhance to master/detail columns at `@media (min-width: 768px)`.

### [2] FAIL TEST — Negative baseline and regression checks

- [ ] **EX1.1-FT.1:** Capture a genuine baseline showing the static-import version does not emit a separate `PersonDetail-*.js` chunk. This was **not captured before development**; if tested now, label it as a controlled comparison, not historical TDD evidence.
- [ ] **EX1.1-FT.2:** Capture a genuine failing loading-state or accessibility assertion before its fix, if any real failure is reproduced. Do not invent a failure or claim the app generated a React render loop without evidence.
- [ ] **EX1.1-FT.3:** Add a reproducible regression test only if needed by the instructor's testing contract. The current Vite JSX scaffold does not include a dedicated test runner by default.

### [3] IMPLEMENT — Components and asynchronous boundary

- [x] Implement `PersonDetail.jsx` using Lab03 scientist data.
- [x] Implement `PersonSkeleton.jsx` with accessible loading attributes.
- [x] Replace eager loading with `React.lazy()` and a Suspense fallback in `App.jsx`.
- [x] Confirm the dynamic module request and successful production build output (screenshots supplied).

### [4] REFACTOR — Rendering, responsiveness and quality checks

- [x] Use shared `.detail-panel` styling for the detail and skeleton regions.
- [x] Create mobile-first layout and a desktop enhancement breakpoint.
- [x] Run ESLint and production build successfully.
- [ ] Inspect overflow/reflow at 320px, 375px, 768px and 1024px; the mobile screenshot alone does not establish zero horizontal overflow.
- [ ] Measure or inspect layout shifts in DevTools; **CLS = 0 is not yet verified**.
- [ ] Resolve or classify the **1 Console/DevTools error indicator** visible in the supplied screenshot.

---

## 2. Lab02 → Lab03 → Lab04 Inheritance Matrix

| Legacy source | Original function | Target in Exercise 1.1 | Decision | Rationale | Verification |
| :--- | :--- | :--- | :---: | :--- | :--- |
| Lab03 Ex2 — `src/data/scientists.js` | `SMART_PEOPLE` records with stable IDs | `src/data/scientists.js` | **REUSE** | Preserve data continuity without inventing a second dataset | People list rendered; module request returned HTTP 200 |
| Lab03 Ex2 — `ScientistDirectory.jsx` | Render a collection of scientist records | `src/App.jsx` master list | **REFACTOR** | Reuse collection concepts while keeping Ex1.1 focused on lazy loading | Visible list of seven records |
| Lab03 Ex1 — semantic component practice | Semantic profile UI | `PersonDetail.jsx` | **REFACTOR** | Semantic article and definition-list fields | Code-level contract; inspect DOM if necessary |
| Lab02 Ex3 / Lab03 Ex3 loading-state practices | Resilient loading presentation | `PersonSkeleton.jsx` | **NEW / ADAPT** | Suspense's module-loading state differs from network fetch state | Skeleton source exists; loading screenshot pending |
| Lab04 Ex1.1 | Separate JS chunk, Suspense boundary | `src/App.jsx`, `src/components/*`, `src/App.css` | **NEW** | Assignment-specific architectural upgrade | Dynamic request 200 and `dist/assets/PersonDetail-*.js` |

**Scope boundary:** React Router v7 with `<Outlet />`, `<NavLink />` and `useParams()` belongs to **Exercise 1.2**; Context form validation belongs to **Exercise 1.3**. Do not mix their code or commits into Exercise 1.1.

---

## 3. Exercise 1.1 Milestones & Task Breakdown

### Milestone M0 — Initialization, Repository Boundaries & Contracts

| Task ID | Description | Prerequisites | Deliverables | Acceptance criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **EX1.1-M0.1** | Scaffold independent Vite + React 19 + JSX project using ESLint. | None | `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `index.html` | Starts with Vite; build/lint commands are available | `[x]` |
| **EX1.1-M0.2** | Preserve isolation from Lab01–Lab03 and Exercise 2/3. | M0.1 | `Lab04_Exercise_1/` directory | No older lab source is overwritten | `[x]` |
| **EX1.1-M0.3** | Reuse `SMART_PEOPLE` and define `PersonDetail({ person })` contract. | M0.1 | `src/data/scientists.js` | Scientist records have `id`, `name`, `age`, `iq` | `[x]` |
| **EX1.1-M0.4** | Document scope, acceptance checks and actual progress in WBS. | M0.1–M0.3 | `TASK_DECOMPOSITION.md` | File contains contract-first process, milestones and statuses supported by evidence | `[ ]` |

**WBS detail:** M0.3.1 inspect Lab03 dataset → M0.3.2 copy source → M0.3.3 verify all seven records display.

### Milestone M1 — Semantic `PersonDetail` Component

| Task ID | Description | Prerequisites | Deliverables | Acceptance criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **EX1.1-M1.1** | Create a separate default-export `PersonDetail({ person })` component. | M0.3 | `src/components/PersonDetail.jsx` | Component receives a selected scientist through props and supports an absent-person fallback | `[x]` |
| **EX1.1-M1.2** | Render semantic profile metadata. | M1.1 | JSX with `<article>`, `<header>`, `<dl>`, `<dt>`, `<dd>` | Shows name, stable ID, age and IQ | `[x]` |
| **EX1.1-M1.3** | Align detail-card styling with shared loading geometry. | M1.2 | `src/App.css` | `.detail-panel` defines shared baseline `min-height: 280px` and responsive dimensions | `[x]` |

**WBS detail:** M1.2.1 create heading → M1.2.2 render key–value pairs → M1.2.3 verify labels and values → M1.2.4 check long-text wrapping.

### Milestone M2 — Accessible Skeleton Fallback

| Task ID | Description | Prerequisites | Deliverables | Acceptance criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **EX1.1-M2.1** | Create `PersonSkeleton` module. | M1.1 | `src/components/PersonSkeleton.jsx` | Loading component is imported by `App.jsx` | `[x]` |
| **EX1.1-M2.2** | Add screen-reader loading semantics. | M2.1 | `aria-busy`, `aria-live`, accessible label, `aria-hidden` placeholders | Loading region exposes intended accessible attributes | `[x]` |
| **EX1.1-M2.3** | Implement placeholder shimmer and reduced-motion behavior. | M2.1 | `src/App.css` | `@keyframes shimmer` and `prefers-reduced-motion: reduce` are present | `[x]` |
| **EX1.1-M2.4** | Prove Skeleton is visible during a pending dynamic import. | M2.1–M2.3 | `evidence/02-suspense-loading.png` | Screenshot shows actual loading state (not a fabricated mock) | `[ ]` |

**WBS detail:** M2.2.1 inspect accessibility tree → M2.2.2 verify loading text → M2.2.3 check focus/reading order.

### Milestone M3 — `React.lazy()` & Suspense Code Splitting

| Task ID | Description | Prerequisites | Deliverables | Acceptance criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **EX1.1-M3.1** | Use `lazy(() => import(...))` for `PersonDetail`. | M1.1 | `src/App.jsx` | Import is dynamic and declared at module scope | `[x]` |
| **EX1.1-M3.2** | Wrap the detail component in `<Suspense>` with `PersonSkeleton` fallback. | M2.1, M3.1 | `src/App.jsx` | Suspense is wired to the lazy component | `[x]` |
| **EX1.1-M3.3** | Verify request origin and response in Chrome Network. | M3.2 | `evidence/03-network-persondetail.png` | `PersonDetail.jsx` returns HTTP 200; initiator from `App.jsx` | `[x]` |
| **EX1.1-M3.4** | Verify production chunk generation. | M3.2 | `dist/assets/PersonDetail-*.js` (generated, ignored by Git) | Successful Vite build emits separate `PersonDetail` JS asset | `[x]` |

**Actual observation:** The supplied build screenshot reported **Vite 8.3.8**, **21 modules transformed**, **build success**, and a separate **`dist/assets/PersonDetail-BSbXBEFE.js`** (approximately **0.87 kB**). This filename is a build artifact, **not a source file to commit**.

### Milestone M4 — Responsive, Accessibility & Runtime Verification

| Task ID | Description | Prerequisites | Deliverables | Acceptance criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **EX1.1-M4.1** | Run ESLint. | M3.2 | Terminal output | `npm run lint` finishes without reported lint errors | `[x]` |
| **EX1.1-M4.2** | Run production build. | M3.2 | Terminal output, `dist/` | `npm run build` succeeds | `[x]` |
| **EX1.1-M4.3** | Validate 375px mobile view. | M1.3, M2.3 | Screenshot at 375px | UI renders with vertically stacked panels | `[x]` |
| **EX1.1-M4.4** | Complete responsive reflow verification. | M4.3 | 320/375/768/1024px captures | No unwanted horizontal scrolling or clipped required text | `[ ]` |
| **EX1.1-M4.5** | Inspect aria semantics in Elements/Accessibility panel. | M2.2 | Screenshot or notes | `aria-busy`, `aria-live` and labels are present as intended | `[ ]` |
| **EX1.1-M4.6** | Verify layout-shift stability. | M2.4 | Performance/Rendering evidence | Loading and loaded views do not introduce material unexpected shifts; report measured CLS if available | `[ ]` |
| **EX1.1-M4.7** | Review browser Console and resolve/classify issues. | M3.2 | Error findings and verification notes | No unexplained app errors; distinguish app defects from browser extensions | `[ ]` |

**Evidence caveat:** A screenshot showed one DevTools error indicator; do not mark the Console clean until it is inspected. A Network request with HTTP 200 establishes loading, **not** full accessibility or measured performance.

### Milestone M5 — Documentation, Evidence & Git Submission

| Task ID | Description | Prerequisites | Deliverables | Acceptance criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **EX1.1-M5.1** | Save real screenshots into the project. | M3, M4 | `evidence/` screenshots | Files reflect authentic browser/terminal states | `[ ]` |
| **EX1.1-M5.2** | Replace outdated WBS with this version and reconcile checkboxes. | M0–M4 | `TASK_DECOMPOSITION.md` | Document matches actual source and verification | `[ ]` |
| **EX1.1-M5.3** | Review Git diff and create Exercise 1.1 commit. | M5.1–M5.2 | Git commit | Descriptive commit covering only `Lab04_Exercise_1` | `[ ]` |
| **EX1.1-M5.4** | Verify committed history and working tree. | M5.3 | `git log`, `git status` | Commit exists; unwanted build artifacts are excluded | `[ ]` |

**Suggested evidence names** (not claims that these files already exist):

```text
evidence/
├── 01-mobile-375px.png
├── 02-suspense-loading.png
├── 03-network-persondetail.png
├── 04-production-build-chunk.png
├── 05-lint-success.png
└── 06-console-accessibility-check.png
```

---

## 4. Verification Record — Observed vs. Pending

| Check | Observed result | Evidence status |
| :--- | :--- | :--- |
| Vite React app renders | People Directory and scientist list visible | Screenshot shared in conversation; save into repository |
| Network dynamic module | `PersonDetail.jsx` request, HTTP 200, initiated by `App.jsx` | Screenshot shared in conversation; save into repository |
| Production code splitting | `dist/assets/PersonDetail-BSbXBEFE.js` generated | Terminal screenshot shared in conversation |
| ESLint | No lint errors shown after `npm run lint` | Terminal screenshot shared in conversation |
| Build | Completed successfully; 21 modules transformed | Terminal screenshot shared in conversation |
| Suspense loading visual | Source wired to a fallback; actual loading-state screenshot not supplied | **Pending** |
| Accessible loading markup | Implemented in provided code, not independently checked in Accessibility tree | **Pending** |
| Mobile reflow | 375px screenshot provided; full overflow checks not shown | **Partially verified** |
| CLS | No actual score or trace captured | **Not verified; do not claim CLS = 0** |
| Browser console | One error indicator appears in screenshot; origin unknown | **Needs inspection** |
| Git history | No Exercise 1.1 Git commit yet | **Not committed** |

---

## 5. Planned Git Commit & Final Quality Gate

**Commit checkpoint (not yet executed):**

```powershell
# Run inside Lab04_Exercise_1
npm run lint
npm run build

git status --short
git add .
git diff --cached
git commit -m "feat(lab04-ex1): implement lazy-loaded person detail with accessible skeleton"
git status --short
git log -1 --oneline
```

Before `git add .`, save the WBS and genuine screenshots, inspect the `.gitignore`, and ensure `dist/` and `node_modules/` are not staged. Exercise 1.1 is separate from **Sprint 1's two router-related commits** required for Exercise 1.2.

### Exit criteria

- [x] JSX app and Lab03 scientist data are integrated.
- [x] React.lazy and Suspense boundary are implemented.
- [x] PersonDetail has a separate production JavaScript chunk.
- [x] Lint and build have passed in the supplied terminal capture.
- [ ] Required screenshots are saved under the project folder.
- [ ] Browser Console error indicator is checked.
- [ ] Accessibility and responsive overflow are verified where not yet evidenced.
- [ ] Task statuses are reconciled with the latest results.
- [ ] Git commit is created and checked.

**Additional documentation:** `PROJECT_STRUCTURE.md` can be useful but was not required by the Exercise 1.1 slide. The Lab04 evaluation slide refers to `AI_FAILURE_AUDIT.md` for genuine observed AI errors; do not claim such errors occurred or copy a teammate's audit into this exercise. Continue to inherit the existing master `PROJECT_RULES.md`, rather than creating a conflicting copy for every exercise.
