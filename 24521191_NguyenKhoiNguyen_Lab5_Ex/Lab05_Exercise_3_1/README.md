# Lab05 Exercise 3.1 — Read-Only Browser Agent Tools with WebMCP

**Student:** Nguyen Khoi Nguyen (24521191) · MSIS207 · UIT  
**Scope:** Lab05 Exercises, no Homework  
**Related Sprint:** Sprint 3  
**Status:** Patch authored; local verification PENDING.

## Objective
Read-Only Browser Agent Tools with WebMCP. Built on Exercise 2.2 frontend and server, plus Exercise 0.2 EVIDENCE_CLIPS data.

## Core engineering contracts
- Tool `searchEvidenceClips` uses JSON Schema `inputSchema`, `player` bounded to 80 chars, `limit` 1..10.
- Returns only id, title, player, fpsTarget, source. Never return secrets, arbitrary HTML, or stored prompts.
- `annotations.readOnlyHint = true` and `untrustedContentHint = true`.
- Use React-maintained `use-webmcp-tool` hook. Modern browser API is `document.modelContext`, not removed `navigator.modelContext`.
- On unsupported browsers present a truthful fallback. Do not simulate tool registration success.

## Setup
1. Extract the full kit; run `RUN_ONCE.ps1` from the Lab5_Ex workspace as described in `README_FIRST.md`.
2. From this Exercise folder run `npm run test`, `npm run lint`, `npm run build`, and `npm run dev`.
3. For Ex2.2 API, start **separate MongoDB replica set** (see `MONGO_REPLICA_SETUP.md`); configure server/.env locally, and run server seed/test/dev.
4. Configure Firebase and Pusher with your own project credentials to test actual auth and websocket. Without real credentials, only offline tests/fallback UI can be verified.
5. For Ex3.1/Ex3.2 use a browser with experimental WebMCP support and inspect tool registration on `/agent-tools`.

## Expected routes
- `/people`, `/people/:id` — Lab04 inheritance.
- `/validation` — Lab04 form inheritance.
- `/evidence` — Lab05 reducer, pagination and reels.
- `/chat` — Firebase/Pusher Chat Workspace.
- `/agent-tools` — read-only and consent-gated WebMCP tools (from Ex3.1).

## Tests
- Case-insensitive pure search
- Limit enforcement
- No leaked extra fields
- No mutation of source list
- WebMCP registration via supported Chromium
- Tool removal on unmount / route change

## Docs
- `TASK_DECOMPOSITION.md` — strict Contract-First loop, milestones and verification.
- `PROJECT_STRUCTURE.md` — architecture, responsibilities, privacy.
- `AI_FAILURE_AUDIT.md` — confirmed vs potential failure modes.
- Shared `project-rules.md`, `SPRINT_3_REQUIREMENTS.md` in the parent Lab5_Ex folder.

## Constraints and remaining verification
- Do not claim real database change event delivery, browser WebMCP functionality, Firebase login or Pusher connection until tested on the actual machine with valid credentials.
- Do not commit `.env`, private keys, `server/node_modules`, `node_modules`, `dist`.
- Sample evidence titles and players are for technical UI testing, not validated real-world telemetry.
