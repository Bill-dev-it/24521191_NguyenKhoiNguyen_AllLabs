# Lab05 Exercise 1.2 — Atomic Reels Endorsement

**Scope:** Exercise 1.2 and Sprint 2 integration with Exercise 1.1. **Status:** implementation template; run verification locally and update evidence.

## Goal
Extend the vertically scrolling Reels from Exercise 1.1 with an Express 5 REST API, MongoDB/Mongoose 8 `EvidenceReel` model, and an atomic endorsement counter. The React app continues to serve demo MP4s from `/public/videos`.

## Architecture
React ReelsFeed → Vite `/api` proxy → Express 5 → Mongoose 8 → MongoDB.

## Quick setup (PowerShell)
1. From `Lab05_Exercise_1_1`, create the sibling `Lab05_Exercise_1_2` and copy the existing Vite baseline (excluding node_modules, dist, evidence); see `IMPLEMENTATION_GUIDE.md`.
2. Copy `server/` from this package into Exercise 1.2.
3. Replace the frontend files using `frontend_patch/`, and **append** the CSS from `frontend_patch/src/reels-additions.css` to existing `src/reels.css`.
4. Add `server/.env` from `server/.env.example`; add `server/.env` and `server/node_modules/` to `.gitignore`.
5. Run local MongoDB (Docker optional), `cd server && npm install && npm run seed && npm run dev`.
6. In another terminal at Exercise 1.2 root, run `npm install && npm run dev`.
7. Verify `http://localhost:5173/evidence` → **Reels**. Run `cd server && npm test` to test atomic concurrency.

## Key endpoints
- `GET /api/health`
- `GET /api/v2/reels` returns MongoDB documents with `_id`.
- `PATCH /api/v2/reels/:id/endorse` increments `endorsements` by **exactly 1** on a **MongoDB ObjectId**.

## Security and correctness caveats
- `runValidators: true` does not validate `$inc`; only expose server-owned +1 increments, never client-selected deltas.
- This endpoint counts clicks and is **not idempotent**. Duplicate requests count twice. The homework later requires a voter-unique/idempotent design.
- No auth, rate limiting, or real esports evidence is claimed for this exercise.
- Never commit `.env`, credentials, database dumps, `node_modules`, or `dist`.

## Verification
Mark PASS only after actual local checks: health endpoint; seeded reels list; PATCH increments; 400/404; concurrent PATCH exact count; frontend playback, Endorse button; `npm run lint`, `npm run build`, `npm run test` and `server/npm test`.

## Documentation
- `TASK_DECOMPOSITION.md`: strict four-stage Contract-First roadmap.
- `PROJECT_STRUCTURE.md`: component and data architecture.
- `AI_FAILURE_AUDIT.md`: observed issues only, not speculative claims.
- `../SPRINT_2_REQUIREMENTS.md`: integrated Sprint 2 acceptance criteria.
