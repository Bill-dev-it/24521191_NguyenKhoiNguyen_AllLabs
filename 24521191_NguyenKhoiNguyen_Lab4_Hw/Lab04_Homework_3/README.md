# LAB04 Homework 03 — Full-Stack Esports Fair-Play Appeal Tribunal

**Student project:** Nguyen Khoi Nguyen / 24521191  
**Course:** UIT Web Application Development  
**Stack:** React 19 + Vite + React Router v7, Context API, Express 5, Mongoose 8, MongoDB 8, Node.js built-in test runner.  
**Status:** Source implementation supplied; actual workstation, browser, MongoDB and Lighthouse checks pending until verified.

## Exact slide-derived contract

- `/dossier/:playerID` dynamic route for Himass and TanVuu, plus `/dossiers` index.
- Context-driven appeal form with synchronous derived field validation; `aria-invalid` and `aria-describedby` binding via `useId()`.
- `useAppealSlaTimer` computes remaining time as `max(0, deadlineUTC - (Date.now() + offsetMs))`, resyncs clock using `/api/time` on `visibilitychange` / window focus, and cleans timers and fetches on unmount.
- Disproportionality matrix purely derived via `useMemo` from dossier source metrics.
- Dedicated AI failure audit recording only real defects.

The PDF labels the esports appeal as Homework 2 in one slide and Homework 4 in a later code contract; we identify it as **Homework 03** here because the user's project sequence is HW1 Gallery, HW2 Swipe Deck, HW3 Tribunal.

## Inheritance and scope

HW3 copies HW2 into a NEW `Lab04_Homework_03` directory using `APPLY_HOMEWORK_3.ps1`. HW2 and HW1 are never modified. Inherited routes `/gallery`, `/swipe`, `/people`, `/validation` must remain intact.

## Development sequence

Read the outer `README_FIRST.md`. Execute these stages separately:

`baseline` -> `red` -> `api` -> `ui` -> `verify`

`red` is a deliberately missing shared-module test, not an AI failure. The `api` stage adds MongoDB models and routes to the existing HW2 Express app; `ui` installs React dossier and Context form. No automatic Git operations.

## Local API routes

| HTTP method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Inherited server health |
| GET | `/api/time` | UTC server time for offset resync |
| GET | `/api/dossiers` | List seed case summaries |
| GET | `/api/dossiers/:playerID` | Case data, latest appeal, serverNow |
| POST | `/api/dossiers/:playerID/appeals` | Validate and persist appeal; 201 |
| GET / POST / DELETE | `/api/profiles`, `/api/swipe`, `/api/swipes` | Inherited Swipe Deck API |

A 400 is returned for validation errors, 404 for unknown players, 409 for closed appeal windows. Unknown mass-assignment properties are rejected. **No identity authentication or production authorization is implemented**; the API is strictly a classroom demo.

### Run commands

```powershell
# In Lab04_Homework_03/server
npm.cmd run seed           # Seed inherited swipe profiles into the NEW DB
npm.cmd run seed:tribunal  # Seed synthetic case dossiers
npm.cmd test               # Fake-store HTTP tests, no MongoDB required
npm.cmd run dev            # localhost:5002

# In Lab04_Homework_03 in a separate terminal
npm.cmd run test
npm.cmd run lint
npm.cmd run build
npm.cmd run dev             # Vite; visit /dossiers
```

`server/.env` is created from `.env.example`: `MONGODB_URI=mongodb://127.0.0.1:27017/lab04_homework_tribunal`, `PORT=5002` and `CLIENT_ORIGIN=http://localhost:5173`. Edit for local configuration but never commit secrets.

To validate real database writes run the outer `RUN_API_SMOKE.ps1` while server is active. It leaves **one uniquely tagged QA appeal** in the dedicated demo DB. It does not erase data.

## Model limitations / academic ethics

- Himass and TanVuu data is **entirely synthetic and illustrative**. The table must not be construed as actual misconduct evidence.
- Disproportionality ratio = `(penaltiesIssued / matchesReviewed * 100) / peerMedianPenaltiesPer100`. A ratio >= 1.5 triggers `review recommended`, not a verdict. The benchmark is hypothetical.
- Frontend timer uses best-effort approximate server offset and absolute UTC; it avoids background-tab counter drift but does not guarantee exact server-time synchronization.
- Concurrent POST requests and authorization are not hardened. For real deployment, add verified identities, player-level access control, anti-CSRF/rate limiting, idempotency keys and transaction-safe deadline checks.
- Web accessibility (WCAG 2.2 AA) and Lighthouse must be measured locally; do not claim scores without saved evidence.

## Required evidence

See `evidence/README.md`: tests/lint/build logs; valid/invalid submissions, MongoDB persistence, new route navigation, countdown after switching tabs, mobile/keyboard screenshots, real Lighthouse. `AI_FAILURE_AUDIT.md` needs three **genuinely observed** AI failures; do not invent them or reclassify a deliberate Red Test.

## Git workflow

Do not commit before the shared Homework 1–3 final QA. When ready, create separate atomic commits by scope and verified fixes; avoid one giant initial snapshot if history is available. Preserve `.env` ignore rules.
