# AI Failure Audit — Lab05 Exercise 2.1

## 1. Scope

React 19, Pusher Channels, room-scoped lifecycle, Firebase v10+ modular authentication. Record *actual* failed generated code or user-observed errors only. Do not use the slide's legacy examples as if they were errors already observed in this project.

## 2. Expected vs Actual

| Concern | Expected | Actual observation | Status |
|---|---|---|---|
| Socket lifecycle | Exactly one active steady-state socket per mounted workspace | Not yet measured | Pending |
| Effect dependencies | `[roomId, dispatch]` without messages dependency | Source design supplied; user implementation to verify | Pending |
| Cleanup | Unbind listener, unsubscribe, disconnect | Mock unit test to run | Pending |
| Firebase Auth | Modular API; Google sign-in with user click | Requires real Firebase config | Pending |
| Secrets | No Pusher secret or Firebase private key in browser | Inspect `.env`, Git staged diff | Pending |

## 3. Audited Risks (not counted as observed AI failures)

| ID | Potential failure | Root cause | Verification / prevention |
|---|---|---|---|
| R1 | Reconnect on every message | `messages` placed in `useEffect` deps | `[roomId, dispatch]` only; 20-message mock and WS inspection |
| R2 | Stale closure | Handler captures changing state | Dispatch reducer action, never read `messages` in callback |
| R3 | Outdated Firebase v8 API | `firebase.auth()` namespace | Use `getAuth`, `GoogleAuthProvider`, `signInWithPopup` |
| R4 | Secret exposed in Vite client | Copying `PUSHER_SECRET` to `VITE_*` | Never expose server secret or Firebase Admin private key |
| R5 | Chat message prompt injection / HTML execution | Rendering untrusted messages as code/HTML | Render text nodes, validate shape and length |
| R6 | Auth confusion | Treating Google UI sign-in as server authorization | Verify ID token on server in Exercise 2.2 |
| R7 | False socket-leak PASS | Mock unit tests are mistaken for network evidence | Verify WS panel separately with live Pusher/backend |

## 4. Observed Failures

None recorded yet for Exercise 2.1. Add any real failure with: failing command/screenshot, cause, exact patch, verification command, and fix commit hash.

## 5. Verification Log

- Node mock transport tests: **Pending**
- Frontend lint/build: **Pending**
- Browser `/chat`: **Pending**
- Firebase Google sign-in: **Pending**
- Pusher WS count under 20 live messages: **Blocked until providers and Exercise 2.2 backend**
- Scoped Git commits: **Pending**
