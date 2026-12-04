# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 2.1

## 1. Development Protocol — Strict 4-Stage Contract-First Loop

```mermaid
flowchart LR
  A[CONTRACT: Pusher channel, message event, auth interface] --> B[FAIL TEST: missing transport helper / cleanup contract]
  B --> C[IMPLEMENT: transport, hook, Firebase modular SDK, room UI]
  C --> D[REFACTOR: verify cleanup, hook dependencies, a11y, build]
```

- **CONTRACT:** Each room has one `room-${roomId}` subscription; `chat-message` includes stable `_id`; `useRealtimeRoom` shall depend on `[roomId, dispatch]`, never `messages`.
- **FAIL TEST:** Write `realtimeConnection.test.mjs` first, capture actual red phase.
- **IMPLEMENT:** Implement room-scoped transport, React hook, Google sign-in, and read-only chat UI.
- **REFACTOR:** Verify cleanup, listener identity, safe rendering, eslint, build, responsive and token handling.

## 2. Milestones

| ID | Deliverable | Acceptance criteria | Status |
|---|---|---|---|
| M0.1 | React 19 + Router inheritance | Original routes function; new project package builds | Pending |
| M0.2 | Node test and TDD | RED stage captured before transport helper exists | Pending |
| M1.1 | `connectRoom.js` | One client per mounted room, complete cleanup, idempotent disconnect | Pending |
| M1.2 | `tests/realtimeConnection.test.mjs` | 4 transport tests + 3 reducer tests pass with mocked transport and pure state | Pending |
| M1.3 | `useRealtimeRoom.js` | Dependencies `[roomId, dispatch]`; no `[messages]` | Pending |
| M2.1 | Firebase modular `getAuth` + Google popup | No v8 namespace; unauthorized config fails gracefully | Pending |
| M2.2 | `ChatWorkspace.jsx` | A11y, stable keys `_id`, room selector, no user write endpoint yet | Pending |
| M3.1 | Environment safety | `.env` ignored, `.env.example` has no live credentials | Pending |
| M3.2 | Browser screenshot | Rooms switch; no console error; 375px works | Pending |
| M3.3 | Provider/live verification | WS panel shows exactly one steady-state socket over 20 messages | Blocked: requires Pusher and Ex 2.2 backend |
| M3.4 | Documentation + commits | Project Structure, Audit, README, scoped commits | Pending |

## 3. Sprint 3 Dependency

- **Exercise 2.2:** MongoDB Change Streams and server Firebase ID token verification; this is not implemented in 2.1.
- **Exercise 3.1–3.2:** WebMCP and user consent, also later scope.
- Link: `../SPRINT_3_REQUIREMENTS.md`.

## 4. Evidence Checklist

- [ ] Failing initial test screenshot
- [ ] Successful unit tests, lint, build
- [ ] `/chat` desktop + mobile screenshots
- [ ] Firebase Google OAuth screenshot with provider configured
- [ ] WS Network panel after live backend available
- [ ] `git log --oneline` with atomic commits
