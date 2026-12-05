# Lab04 Homework 02 — Hẹn Hò Nhưng Không Yêu Swipe Deck

**Student:** Nguyen Khoi Nguyen (24521191)  
**Course:** Web Application Development — UIT  
**Stack:** React 19 + Vite 8 + React Router v7; Express 5 + Mongoose 8 + MongoDB 8  
**Status:** Implementation kit supplied. Local integration and manual WCAG verification pending.

## Requirements covered

- ArrowLeft=Pass, ArrowRight=Like, ArrowUp=Super Like, Backspace=Undo (only when focused on deck).
- Drag left, right, up via Pointer Events. Threshold 60px; guards against accidental diagonal gestures.
- LIFO Undo stored in MongoDB; reset to last active card. Score calculated **only** from saved history: LIKE +10, PASS −5.
- Live queue, summary, undo history; accessible controls; mobile-first responsive and reduced-motion.
- Express 5 async routes; Mongoose 8 no deprecated connection flags; `MONGODB_URI` exclusively via `.env`.
- Preserve Lab04 Homework 1 Gallery and Lab04 inherited people/validation routes.

## Run locally

1. Start MongoDB (your existing `lab05-mongo` Docker container can be reused on localhost:27017; no need to create another container):

```powershell
docker start lab05-mongo
docker exec lab05-mongo mongosh --quiet --eval "db.adminCommand({ ping: 1 })"
```

2. Open terminal in `Lab04_Homework_02/server`, copy `.env.example` to `.env`, seed and run backend:

```powershell
Copy-Item .env.example .env
npm install
npm run seed
npm test
npm run dev
```

3. In another terminal, go to `Lab04_Homework_02`:

```powershell
npm install
npm run test
npm run lint
npm run build
npm run dev
```

4. Open Vite's printed URL, then `/swipe` (normally `http://localhost:5173/swipe`). Backend is at `http://127.0.0.1:5002` and proxied by Vite `/api`.

## QA scenarios

| Scenario | Expected |
|---|---|
| Right swipe on first card | New item saved; score +10; next card |
| Left swipe on second card | Score +5 overall; next card |
| Undo | Last saved swipe removed; score +10; previous card restored |
| Reload after swipes | Same active card, score and history from server |
| ArrowUp | LIKE with +10 and `direction=up` |
| Fast repeated taps on throttled network | No double POST from same tab |
| Invalid JSON or direction to backend | 400 |
| Out-of-sequence profile ID | 409 |
| Mobile 375px | Controls visible, no horizontal scrolling |
| `/gallery`, `/people`, `/validation` | Previous features still available |

## Unit tests

`tests/swipeDeck.test.mjs`: 6 new pure JS tests. `server/test/swipeContracts.test.mjs`: 3 contract tests. `server/test/swipeApi.test.mjs`: 3 HTTP tests with fake data store. Existing HW1 tests continue to run. MongoDB-integration is a separate manual gate.

## Governance

See `TASK_DECOMPOSITION.md`, `PROJECT_STRUCTURE.md`, `AI_FAILURE_AUDIT.md`, and shared `../project-rules.md`. All Git commits remain deferred until Homework 1, 2 and 3 have been reviewed together; final session should still use atomic commits, **not one giant commit**.
