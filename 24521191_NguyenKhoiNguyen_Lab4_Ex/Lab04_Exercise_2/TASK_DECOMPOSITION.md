# Task Decomposition & Contract-First Roadmap — Exercise 1.2: React Router v7 Master–Detail

> Project: `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_2`  
> Source: `[UIT-S3T] Lab 4.pdf`, pages 10–12 and 22.  
> Status: **IMPLEMENTATION / VERIFICATION PENDING**. Tick tasks only after testing.

## 1. Strict 4-Stage Contract-First Loop

```mermaid
flowchart LR
    A["1 CONTRACT: /people, /people/:id, layout & 404"] --> B["2 FAIL TEST: verify old SPA lacks nested routes"]
    B --> C["3 IMPLEMENT: Routes, NavLink, Outlet, useParams"]
    C --> D["4 REFACTOR: lazy detail, responsive grid, accessibility"]
```

- **Contract**: The `PeopleLayout({people})` contract renders navigation and `<Outlet />`; `PersonDetail({people})` calls `useParams()`, finds the matching item by stable string ID and returns semantic `<dl>` or a 404 state.
- **Fail Test**: Record the actual pre-change failure if reproduced. Do not retroactively claim a test was run.
- **Implement**: Use React Router v7 declarative syntax, not deprecated `<Switch>`, `exact`, or `component=`.
- **Refactor**: Reuse the Exercise 1.1 lazy detail/skeleton behavior, test responsive grid, keyboard navigation, and deep links.

## 2. Cross-Lab Inheritance Matrix

| Source | Legacy functionality | Target | Decision | Reason | Verification |
| --- | --- | --- | --- | --- | --- |
| Lab03 Exercise 2 `src/data/scientists.js` | Stable `SMART_PEOPLE` IDs | `src/data/scientists.js` | REUSE | Preserve real dataset and IDs | Check `sp-1` route |
| Lab04 Exercise 1.1 `PersonDetail.jsx` | Semantic person dossier | Dynamic person route | REFACTOR | Needs `useParams()` and lookup | Test known and unknown IDs |
| Lab04 Exercise 1.1 `PersonSkeleton.jsx` | Accessible fallback | Lazy route fallback | REUSE | Preserve code splitting | Network + build |
| Lab04 Exercise 1.1 CSS | Mobile-first tokens, layout | React Router page | REFACTOR | Responsive master–detail | 320–1440px check |

## 3. Milestones and Tasks

### M0 — Project Setup

| Task ID | Description | Prerequisite | Deliverable | Acceptance criteria | Status |
| --- | --- | --- | --- | --- | :---: |
| EX1.2-M0.1 | Scaffold React 19/Vite JSX application with ESLint | None | `package.json`, `src/main.jsx` | `npm run dev` works | `[ ]` |
| EX1.2-M0.2 | Install React Router v7 | M0.1 | `package-lock.json` | `react-router` v7 installed | `[ ]` |
| EX1.2-M0.3 | Copy real Lab03 dataset and reusable Lab04 CSS | M0.1 | `src/data/scientists.js`, styles | IDs preserved; no changes to older exercises | `[ ]` |

### M1 — Declarative Router and Nested Layout (Commit 1)

| Task ID | Description | Prerequisite | Deliverable | Acceptance criteria | Status |
| --- | --- | --- | --- | --- | :---: |
| EX1.2-M1.1 | Wrap app in `<BrowserRouter>` | M0 | `src/main.jsx` | Client navigation works | `[ ]` |
| EX1.2-M1.2 | Configure `/`, `/people`, nested index and wildcard routes | M1.1 | `src/App.jsx` | Root redirects; `/people` renders | `[ ]` |
| EX1.2-M1.3 | Implement `PeopleLayout` with `NavLink`, `<Outlet />` | M1.2 | `src/components/PeopleLayout.jsx` | Nav links with active styles | `[ ]` |
| EX1.2-M1.4 | Build mobile-first navigation/grid styles | M1.3 | `src/App.css` | No horizontal overflow at 375px | `[ ]` |
| EX1.2-M1.5 | Verify and commit router layout | M1.4 | Commit 1 | Lint/build pass, diff reviewed | `[ ]` |

### M2 — Dynamic PersonDetail & Error Handling (Commit 2)

| Task ID | Description | Prerequisite | Deliverable | Acceptance criteria | Status |
| --- | --- | --- | --- | --- | :---: |
| EX1.2-M2.1 | Inherit detail and skeleton components from Exercise 1.1 | M1.5 | Two JSX files | Existing behavior preserved | `[ ]` |
| EX1.2-M2.2 | Implement `useParams()` and `people.find()` | M2.1 | `PersonDetail.jsx` | `/people/sp-1` shows Johann Goethe | `[ ]` |
| EX1.2-M2.3 | Handle missing/invalid IDs with explicit 404 UI | M2.2 | `PersonDetail.jsx` | `/people/invalid` never crashes | `[ ]` |
| EX1.2-M2.4 | Preserve lazy import + Suspense and skeleton | M2.1 | `App.jsx` | Separate production chunk | `[ ]` |
| EX1.2-M2.5 | Verify navigation, back/forward, direct reload, responsiveness | M2.4 | Screenshot/log evidence | 320/375/768/1024px and URLs pass | `[ ]` |
| EX1.2-M2.6 | Complete architecture, audit and README; commit scope | M2.5 | Markdown docs, Commit 2 | Two actual commits recorded | `[ ]` |

## 4. Verification Matrix

| Check | Expected | Actual | Status |
| --- | --- | --- | --- |
| `npm run lint` | Exit 0 | Not run in this scaffold | Pending |
| `npm run build` | Exit 0 | Not run in this scaffold | Pending |
| `/` | Redirect to `/people` | Not tested | Pending |
| `/people` | Layout and welcome view | Not tested | Pending |
| `/people/sp-1` | Johann Goethe profile | Not tested | Pending |
| `/people/missing` | 404 person not found | Not tested | Pending |
| Browser back/forward | Nav selection updates | Not tested | Pending |
| Production lazy chunk | `PersonDetail-*.js` in `dist/assets` | Not tested | Pending |
| Responsive / keyboard | No overflow, visible focus | Not tested | Pending |

## 5. Required Atomic Commits (Lab04 Slide, Sprint 1)

1. `feat(lab04-ex1.2): implement React Router v7 nested people layout`
2. `feat(lab04-ex1.2): add lazy person detail route and 404 handling`

**Git safety**: Run `git status --short`, `git diff --cached`, `git diff --check`, lint and build before each commit. No rebase/amend/force push. Do not claim commits exist before running them.
