# LAB04 Homework 02 — Task Decomposition & Contract-First Roadmap

**Topic:** Full-Stack Interactive Card-Swipe Deck — *Hẹn Hò Nhưng Không Yêu*  
**Course:** Web Application Development — UIT  
**Student:** Nguyen Khoi Nguyen — 24521191  
**Source:** `[UIT-S3T] Lab 4.pdf`, Card-Swipe homework specification (printed page 20), code contracts for gesture/score (page 30) and Express/Mongoose 8 (page 31).

## 1. Strict 4-Stage Contract-First Loop

```mermaid
flowchart LR
  A["1. CONTRACT — keys, gestures, queue and APIs"] --> B["2. FAIL TEST — baseline module absent"]
  B --> C["3. IMPLEMENT — React + Express + Mongoose"]
  C --> D["4. REFACTOR — a11y, mobile and correctness"]
```

**Contracts**
- Keys: ArrowLeft -> `left/PASS`; ArrowRight -> `right/LIKE`; ArrowUp -> `up/LIKE` (visual label **Super Like**); Backspace -> Undo last persisted action.
- Pointer threshold: horizontal ±60 px and upward −60 px, with dominant-axis detection. Ignore typing inside native fields.
- History: immutable, LIFO; Undo deletes latest saved swipe on server before removing it on client. A failed request **must not** advance deck or history.
- Derived score: `LIKE = +10`, `PASS = -5`. Never persist a separate React `score` state.
- Backend: `GET /api/profiles`, `GET /api/swipes?sessionId=`, `POST /api/swipe`, `DELETE /api/swipes/:id?sessionId=`; Node/Express 5 + Mongoose 8, async/await, URI only from environment.
- Testability: pure helpers and HTTP route tests with injected test store; MongoDB-backed integration remains pending until local runtime.

## 2. Milestone Plan

| ID | Task | Scope | Acceptance | Status |
|---|---|---|---|---|
| M0.1 | Inherit Lab04 Homework 1 without touching original | Project root | React 19, Vite, Router v7, gallery preserved | Kit supplied; local pending |
| M0.2 | Define contracts and red tests | tests/ and docs | `swipeDeck.test.mjs` fails before deckLogic exists | Pending actual screenshot |
| M1.1 | Pure swipe/score/gesture helpers | `src/swipe/deckLogic.js` | Correct keyboard mapping and +10/−5 derivation | Unit sample checked |
| M1.2 | Pointer and keyboard UI | `SwipeDeck.jsx`, `swipe.css` | Arrow keys, Backspace, pointer, accessible controls, 320/375px | Browser pending |
| M1.3 | LIFO history with storage rehydration | `useSwipeSession.js`, `api.js` | Reload persists per-session history; failed API leaves UI intact | Browser pending |
| M2.1 | Express API routes and error handler | `server/src/app.js` | 200/201, 400, 404, 409; no unhandled promise | API tests pending local |
| M2.2 | Mongoose models and seed | `Profile.js`, `Swipe.js`, `seed.js` | Seed idempotent; `MONGODB_URI` env only | Local DB pending |
| M2.3 | Undo API | `mongooseStore.js` | Only latest swipe deleted; no stale local state | Local DB pending |
| M3.1 | Vite proxy /api -> 5002 | `vite.config.js` | No CORS issue; frontend/backend independent processes | Browser pending |
| M3.2 | Run unit and API tests | root + server test suites | All automated tests pass | Pending local |
| M4.1 | Accessibility & performance | Chrome DevTools + keyboard | WCAG 2.0/2.2 AA manual audit; reduced-motion; 44px targets | Pending |
| M4.2 | Evidence, AI audit and report readiness | docs + evidence/ | screenshots + 3 genuinely detected AI errors/fix commits (homework only) | Pending |
| M5.1 | Atomic commits after all 3 Homework reviewed | entire Lab04 Homework tree | Separated baseline/tests/feature/backend/fixes/docs, no history rewrite | Deferred by user |

## 3. Verification Gates

1. `npm run test` root: inherited gallery + form tests, and six swipe logic tests.
2. `npm run lint` root: oxlint returns 0.
3. `npm run build` root: Vite outputs production assets; PersonDetail chunk remains lazy.
4. `npm test` under `server/`: validation and HTTP API tests.
5. `npm run seed` under `server/`: MongoDB connection and idempotent six profiles.
6. Browser: keyboard/pointer/Undo/reload plus `/gallery`, `/people`, `/validation` preserved.
7. Screen reader labels, focus rings, high-contrast palette, and reduced-motion mode inspected.
8. No commits for HW2 yet by current user instruction; defer until all HW are reviewed.

## 4. Evidence Required

- Contract + failing test terminal (actual, not fabricated).
- Test + lint + build output (root and server), MongoDB seed and API.
- Screenshots: desktop UI, mobile 375px, card queue, score after two swipes, Undo, reload persistence.
- Browser Console and Network requests `POST /api/swipe`, `DELETE /api/swipes/:id`.
- Git log after final combined *commit session* for all Homework (still multiple atomic commits).

## 5. Inheritance Traceability

Lab02/03 UI/react basics -> Lab04 Ex1–3 routes, async validation -> HW1 URL/deep-link gallery -> HW2 route `/swipe` + persisted swipe interactions -> HW3 tribunal.
