# Lab05 — Exercise 0.1: Pure Reducer & Split Context

**Course:** Web Application Development (UIT)  
**Student:** Nguyen Khoi Nguyen — 24521191  
**Status:** In progress — update after actual checks.

## Objective

Extend the Lab04 React 19 app with a pure `appReducer`, distinct `AppStateContext` and `AppDispatchContext` providers, a dispatch-only `ThemeToggle` and an accessible React state demonstration on `/evidence`. Preserve inherited `/people`, `/people/:id` and `/validation` routes.

## Run

```bash
npm install
npm run test
npm run lint
npm run build
npm run dev
```

## Verification Plan

- Reducer tests prove immutable state transitions and invalid-action handling.
- Dark/light theme toggling changes `document.documentElement.dataset.theme`.
- Page/tab changes do not create direct state subscriptions for `ThemeToggle`; use React DevTools Profiler to examine actual commits.
- Existing Lab04 dynamic route, 404 and form behavior still work.

## Documentation

- `TASK_DECOMPOSITION.md`: contract-first WBS and milestone status.
- `PROJECT_STRUCTURE.md`: architecture and responsibilities.
- `AI_FAILURE_AUDIT.md`: observed defects and potential risks.
- `../project-rules.md`: shared Lab05 governance rules.

## Next Exercise

Exercise 0.2 will add derived pagination and a responsive evidence grid; no secondary `useEffect` pagination state.
