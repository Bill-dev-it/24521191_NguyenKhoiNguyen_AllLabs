# Lab05 Exercise 3.2 — Human-in-the-Loop Agent Consent & Security Metadata

**Student:** Nguyen Khoi Nguyen (24521191) · MSIS207 · UIT  
**Scope:** Lab05 Exercises, no Homework  
**Related Sprint:** Sprint 3  
**Status:** Patch authored; local verification PENDING.

## Objective
Human-in-the-Loop Agent Consent & Security Metadata. Built on Exercise 3.1 WebMCP read tools and Exercise 2.2 Firebase-token secured Chat API.

## Core engineering contracts
- Tool `sendSupportMessage` registers only while authenticated. It accepts validated `{roomId,message}` and must not make any POST without a separate human approval click.
- Because current WebMCP `execute(input,{signal})` does not expose the old slide `client.requestUserInteraction()`, use the app native `<dialog>` as a required consent gate.
- The tool is consequential (`annotations.consequentialHint=true`); `AbortSignal` cancels pending requests.
- The server *also* verifies Firebase ID token and re-derives senderUid, so UI approval cannot replace backend authorization.
- `public/llms.txt` describes tools and policies but **does not** grant rights or authenticate agents.
- Keep the existing React 19 architecture. Native CSS Modules and lucide-react replace need for legacy styles/icons; do not install React 9 or deprecated dependencies.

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
- Bad rooms/oversized text blocked
- No API POST after user rejection
- API POST exactly once after user approval
- Cancellation blocks POST
- Missing Firebase sign-in disables mutation tool
- WebMCP is gracefully unavailable without browser support
- No browser JS secrets or credentials committed

## Docs
- `TASK_DECOMPOSITION.md` — strict Contract-First loop, milestones and verification.
- `PROJECT_STRUCTURE.md` — architecture, responsibilities, privacy.
- `AI_FAILURE_AUDIT.md` — confirmed vs potential failure modes.
- Shared `project-rules.md`, `SPRINT_3_REQUIREMENTS.md` in the parent Lab5_Ex folder.

## Constraints and remaining verification
- Do not claim real database change event delivery, browser WebMCP functionality, Firebase login or Pusher connection until tested on the actual machine with valid credentials.
- Do not commit `.env`, private keys, `server/node_modules`, `node_modules`, `dist`.
- Sample evidence titles and players are for technical UI testing, not validated real-world telemetry.
