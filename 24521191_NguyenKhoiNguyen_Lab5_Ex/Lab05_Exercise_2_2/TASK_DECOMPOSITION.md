# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 2.2 — MongoDB Change Streams & Firebase Token-Verified Chat API

**Student:** Nguyen Khoi Nguyen — 24521191  
**Course:** Web Application Development (MSIS207)  
**Scope:** Exercise 2.2 (Lab05); Homework not included  
**Inheritance:** Exercise 2.1 React Chat and Exercise 1.2 Express/Mongoose backend  
**Status:** IMPLEMENTATION KIT PREPARED; local installation, manual/real integration and Git verification PENDING.

## 1. Mandatory Strict 4-Stage Contract-First Loop

```mermaid
flowchart LR
    C[1 CONTRACT: API, schema, security] --> F[2 FAIL TEST: RED evidence]
    F --> I[3 IMPLEMENT: minimal code]
    I --> R[4 REFACTOR: preserve green tests]
    R --> V[Verify + document actual results]
```

This kit provides tests and code together for an automated handoff. **Do not claim historical RED tests were observed.** To demonstrate genuine Contract-First in the student environment, run tests before copying the implementation or use a new test of an unsupported case, capture real failing output, then fix it. Preserve existing code and commits.

## 2. Core contracts
- POST `/api/v2/chat/:roomId/messages` requires `Authorization: Bearer <Firebase ID token>`. Body is `{ "text": "1..1000 chars" }` only.
- GET `/api/v2/chat/:roomId/messages` returns up to 50 recent messages, requires authentication.
- Never accept `senderUid`, `role` or `senderName` from request body. Derive them from verified token (role fixed to member).
- `Message.watch([{ $match: {operationType:"insert"} }])` requires MongoDB replica set; stream publishes `chat-message` once.
- Server Pusher secret and Firebase Admin credentials only in `.env`/ADC, not `VITE_*` browser config.

## 3. Milestone Breakdown

| Task ID | Description | Deliverables/Acceptance | Status |
| :--- | :--- | :--- | :---: |
| **M0.1** | Inherit Ex2.1 frontend + Ex1.2 server, without copying secrets | Independent Ex2.2 directory, gitignore | Pending |
| **M1.1** | Define room and payload contracts | validateMessageInput, validateRoom, toPublicMessage | Pending |
| **M1.2** | Create normalized Mongoose Message schema | roomId, text, senderUid, senderName, role, timestamps | Pending |
| **M2.1** | Verify Firebase Bearer ID token server-side | Middleware rejects 401/503, never trust senderUid from body | Pending |
| **M2.2** | Implement secure GET and POST chat routes | 401, 400, 201, history limit, role member | Pending |
| **M3.1** | Implement insert-only MongoDB Change Stream | One stream, reconnect on error, cleanup | Pending |
| **M3.2** | Publish Pusher chat-message with stable ID | channel room-{id}, no duplicate publish in route | Pending |
| **M4.1** | Integrate MessageComposer and historical message GET | Authenticated client + room switch + dedupe | Pending |
| **M5.1** | Run mock tests, lint, build | Mock auth, validation, route & stream tests | Pending |
| **M5.2** | Run real replica set, Firebase and Pusher integration | 10 messages, one socket, fresh records | Pending |
| **M5.3** | Write docs and atomic commits | README, WBS, structure, AI audit | Pending |

## 4. Automated and Manual Verification Matrix

| Case | Method or expected behavior | Local status |
| --- | --- | --- |
| T01 | Unauthorized returns HTTP 401 | **PENDING on student machine** |
| T02 | Invalid room/body returns HTTP 400 | **PENDING on student machine** |
| T03 | Server derives sender identity from verified token | **PENDING on student machine** |
| T04 | Change Stream insert emits stable _id | **PENDING on student machine** |
| T05 | Change Stream retry and stop cleanup | **PENDING on student machine** |
| T06 | One browser websocket across 10+ messages (real integration only) | **PENDING on student machine** |
| T07 | Two-browser chat update (real credentials only) | **PENDING on student machine** |

**Kit-level verification:** 12 dependency-free pure Node tests across three exercises passed in the authoring environment; the specific local dependency-installed integration tests above remain Pending. This does not certify real Pusher/Firebase/WebMCP/MongoDB operation.

## 5. Evidence required
- Terminal: `npm run test`, `npm run lint`, `npm run build` (root), separate server tests (Ex2.2), timestamp and path.
- Chrome DevTools: mobile 375px, visible route, console, Network/WS if connected.
- Any WebMCP registration must be tested only in a browser that supports the experimental API.
- Capture real inputs, expected outputs, statuses, and full git commit hashes.
- Do not expose any auth tokens or server secrets in screenshots.

## 6. Git discipline
- Separate source, security/tests and documents commits. See root `GIT_COMMANDS.md`.
- Inspect `git status --short`, `git branch --show-current`, and intended paths before staging.
- Never rewrite existing history, force-push, stage `node_modules`, `dist`, `.env` or Firebase service account JSON.

## 7. Sprint 3 handoff
The integrated deliverable combines Ex2.1 room lifecycle, Ex2.2 stream + verified API, and Ex3.1/3.2 read/write agent tools with human gate. Do not mark Sprint 3 DONE until the real WebSocket and approval checks pass.
