# Lab05 — Exercise 0.2: Zero-Effect Pagination & Container Queries

**Course:** Web Application Development (MSIS207) — UIT  
**Student:** Nguyen Khoi Nguyen — 24521191  
**Status:** Planned; update after verified local run.

## Goals

- Keep React 19 / Vite / React Router application inherited from Lab04 and Lab05 Exercise 0.1.
- Derive filtered and paginated evidence lists during render without a secondary `useEffect` state copy.
- Preserve pure reducer, separate state/dispatch contexts, and dispatch-only ThemeToggle.
- Render stable clip identifiers and accessible navigation with responsive CSS `@container` queries.

## Start

```bash
npm install
npm run test
npm run lint
npm run build
npm run dev
```

Open `/evidence`; switch from Reels (later exercise placeholder) to Evidence.

## Planned Behavior

- 14 **synthetic demonstration** clip records; **no actual videos or verified allegations**.
- Six cards per page: page 1 = 6, page 2 = 6, page 3 = 2.
- Tag filters: All, Himass, TanVuu. Filter selection resets page 1.
- Previous/Next disabled at boundaries; no index-derived React keys.
- Container queries replace rigid 800px layout; all button targets at least 44px high.

## Verify

- `npm run test`: ensure reducer and selector cases pass.
- `npm run lint` and `npm run build`: exit successfully.
- React DevTools Profiler: ThemeToggle not rendered as a result of state-only pagination changes.
- Check 375px and 1024px widths, keyboard focus, filters and page boundaries.
- Ensure `/people`, `/people/:id` and `/validation` still work.

## Documentation

- `TASK_DECOMPOSITION.md`: Contract-First loop, milestones, checkpoints.
- `PROJECT_STRUCTURE.md`: architecture / component map.
- `AI_FAILURE_AUDIT.md`: failures and prevention, with real evidence only.
- `../project-rules.md`: shared Lab05 governance.

## Sprint 1

Exercise 0.1's pure reducer and split Context combine with Exercise 0.2's derived evidence dashboard. The slide requires **at least 2 atomic commits** across the Sprint. Keep commit scopes narrow and preserve authentic history.
