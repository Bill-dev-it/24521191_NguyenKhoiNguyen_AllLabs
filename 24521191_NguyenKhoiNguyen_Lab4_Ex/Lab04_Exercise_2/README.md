# Lab04 Exercise 1.2 — React Router v7 Master–Detail SPA

## Objective

Implement declarative routing, nested shared layouts, active navigation and dynamic person dossier pages. Inherit `SMART_PEOPLE` from Lab03 Exercise 2 and lazy-loaded detail/skeleton components from Lab04 Exercise 1.1.

## Stack

React 19 • JavaScript/JSX • Vite • React Router v7 • ESLint • mobile-first CSS

## Run

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm run build
```

Routes to test:
- `/` → redirects to `/people`
- `/people` → directory layout and welcome state
- `/people/sp-1` → known person profile
- `/people/invalid` → 404 person state
- `/missing-page` → application 404

Also check active `NavLink`, browser history, deep-link reload, responsive layouts and lazy route chunk in `dist/assets`.

## Architecture and documentation

- `TASK_DECOMPOSITION.md` — Contract-first WBS, quality gates and commit checkpoints.
- `PROJECT_STRUCTURE.md` — Route/component design, inheritance and data flow.
- `AI_FAILURE_AUDIT.md` — Confirmed AI incidents, potential risks and real verification evidence.
- `../project-rules.md` — Shared Lab04 governance.

## Git commit contract

Sprint 1 from the Lab04 slide requires two atomic commits: (1) Router layout; (2) Detail route handling. Keep real screenshots and actual test outcomes; do not record invented metrics.
