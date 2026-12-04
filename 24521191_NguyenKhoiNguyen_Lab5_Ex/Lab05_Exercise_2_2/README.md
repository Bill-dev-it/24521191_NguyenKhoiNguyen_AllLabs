# Lab05 Exercise 2.2 — MongoDB Change Streams & Firebase Token-Verified Chat API

**Student:** Nguyen Khoi Nguyen (24521191) · MSIS207 · UIT  
**Scope:** Lab05 Exercises, no Homework  
**Related Sprint:** Sprint 3  
**Status:** Patch authored; local verification PENDING.

## Objective
MongoDB Change Streams & Firebase Token-Verified Chat API. Built on Exercise 2.1 React Chat and Exercise 1.2 Express/Mongoose backend.

## Core engineering contracts
- POST `/api/v2/chat/:roomId/messages` requires `Authorization: Bearer <Firebase ID token>`. Body is `{ "text": "1..1000 chars" }` only.
- GET `/api/v2/chat/:roomId/messages` returns up to 50 recent messages, requires authentication.
- Never accept `senderUid`, `role` or `senderName` from request body. Derive them from verified token (role fixed to member).
- `Message.watch([{ $match: {operationType:"insert"} }])` requires MongoDB replica set; stream publishes `chat-message` once.
- Server Pusher secret and Firebase Admin credentials only in `.env`/ADC, not `VITE_*` browser config.

## Setup
1. Extract the full kit; run `RUN_ONCE.ps1` from the Lab5_Ex workspace as described in `README_FIRST.md`.
2. From this Exercise folder run `npm run test`, `npm run lint`, `npm run build`, and `npm run dev`.
3. For Ex2.2 API, start **separate MongoDB replica set** (see `MONGO_REPLICA_SETUP.md`); configure server/.env locally, and run server seed/test/dev.
4. Configure Firebase and Pusher with your own project credentials to test actual auth and websocket. Without real credentials, only offline tests/fallback UI can be verified.
5. For Ex3.1/Ex3.2 use a browser with experimental WebMCP support and inspect tool registration on `/chat`.

## Expected routes
- `/people`, `/people/:id` — Lab04 inheritance.
- `/validation` — Lab04 form inheritance.
- `/evidence` — Lab05 reducer, pagination and reels.
- `/chat` — Firebase/Pusher Chat Workspace.
- `/agent-tools` — read-only and consent-gated WebMCP tools (from Ex3.1).

## Tests
- Unauthorized returns HTTP 401
- Invalid room/body returns HTTP 400
- Server derives sender identity from verified token
- Change Stream insert emits stable _id
- Change Stream retry and stop cleanup
- One browser websocket across 10+ messages (real integration only)
- Two-browser chat update (real credentials only)

## Docs
- `TASK_DECOMPOSITION.md` — strict Contract-First loop, milestones and verification.
- `PROJECT_STRUCTURE.md` — architecture, responsibilities, privacy.
- `AI_FAILURE_AUDIT.md` — confirmed vs potential failure modes.
- Shared `project-rules.md`, `SPRINT_3_REQUIREMENTS.md` in the parent Lab5_Ex folder.

## Constraints and remaining verification
- Do not claim real database change event delivery, browser WebMCP functionality, Firebase login or Pusher connection until tested on the actual machine with valid credentials.
- Do not commit `.env`, private keys, `server/node_modules`, `node_modules`, `dist`.
- Sample evidence titles and players are for technical UI testing, not validated real-world telemetry.
