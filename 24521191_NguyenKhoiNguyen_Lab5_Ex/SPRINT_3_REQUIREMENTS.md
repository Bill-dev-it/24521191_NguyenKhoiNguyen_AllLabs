# Lab05 — Sprint 3 Requirements

## Real-Time Agentic Web Chat Workspace: Firebase, Change Streams, WebSocket Lifecycle & WebMCP

> **Scope:** Exercise 2.1 + Exercise 2.2 + Exercise 3.1 + Exercise 3.2, with integrated Sprint 3 and live defense.  
> **Slides:** *Lab 5 Web.pdf* pp. 13–17 (Exercise and Sprint 3), p. 18 (live defense/audit), pp. 25–26 (backend + WebMCP code contracts); global rules p. 3.  
> **Status:** PLANNED — no evidence of this Sprint implemented in the current conversation.  
> **Technology status warning (2026-12-04):** lecture uses early WebMCP API names; modern WebMCP draft changed API shape, documented in §9.

## 1. Sprint objective and integrated deliverable

Build a working multi-room/community support chat workspace where authenticated users exchange messages, new database writes are broadcast to connected clients, and browser AI agents can *discover read-only tools* and request actions only through a controlled human-consent path. Retain existing React 19 reducer/Context and Evidence/Reels features.

Four skill sets converge:

1. **Real-time client (Ex2.1):** stable Pusher/WebSocket subscription, correct cleanup, modular Firebase authentication.
2. **Real-time backend (Ex2.2):** Express 5, Mongoose 8, validated messages, MongoDB Change Streams and verified bearer token middleware.
3. **Agent-facing read-only tools (Ex3.1):** discover/search evidence with a schema and explicit lifecycle.
4. **Mutation consent/policy (Ex3.2):** user approval before agent-triggered network writes; metadata policy and prompt-injection boundaries.

## 2. End-to-end architecture

```mermaid
flowchart TB
    U["Human user and browser agent"] --> UI["React 19 Chat Workspace"]
    UI --> A["Firebase Auth modular Google OAuth"]
    UI --> H["useRealtimeRoom(roomId) + Pusher subscription"]
    UI --> API["Express 5 API / chat messages"]
    A --> API
    API --> TOK["verify Firebase ID token + authorization"]
    TOK --> M[("MongoDB replica set / messages")]
    M --> CS["Message.watch change stream"]
    CS --> PUB["Server-side Pusher trigger"]
    PUB --> H
    H --> RED["AppDispatchContext APPEND_MESSAGE"]
    UI --> MCP["WebMCP tools, feature detected"]
    MCP --> CON["Explicit human approval gate"]
    CON --> API
```

Data model and topics are illustrative; do not reuse confidential chat text or make unsupported claims about public individuals in a production demonstration.

## 3. Requirement traceability by Exercise

| ID | Exercise | Core contract | Acceptance gate | Status |
|---|---|---|---|---|
| S3-REQ-01 | 2.1 | Stable `useRealtimeRoom(roomId)` subscription and cleanup | Exactly one active WS connection at a time after settling, including room switch | NOT STARTED |
| S3-REQ-02 | 2.1 | No `[messages]` effect dependency | 10/15/20 message tests do not trigger per-message reconnects | NOT STARTED |
| S3-REQ-03 | 2.1 | Firebase **modular** SDK | Google sign-in and sign-out; no v8 `firebase.auth()` APIs | NOT STARTED |
| S3-REQ-04 | 2.2 | Validated Message schema | `roomId`, sender UID/name, role/text, `timestamps:true` | NOT STARTED |
| S3-REQ-05 | 2.2 | Change Streams for inserts with stable `_id` | Persisted message delivered to room once with stable identifier | NOT STARTED |
| S3-REQ-06 | 2.2 | Server verifies ID tokens | Missing/invalid bearer token returns 401; role/room access enforced | NOT STARTED |
| S3-REQ-07 | 2.2 | Runtime secrets confined to server | Git secret scan clean; `.env.example` safe | NOT STARTED |
| S3-REQ-08 | 3.1 | Registered read-only evidence search tool | Feature detect, typed input, returns finite sanitized results | NOT STARTED |
| S3-REQ-09 | 3.1 | Tool unregistration on unmount | After navigation tool is no longer discoverable | NOT STARTED |
| S3-REQ-10 | 3.2 | Agent mutations require human confirmation | No write before explicit user approval; cancellation clean | NOT STARTED |
| S3-REQ-11 | 3.2 | `public/llms.txt` and crawler policy | Correct routes, realistic limits, no private config | NOT STARTED |
| S3-REQ-12 | 3.2 | WCAG 2.2 AA-oriented UI | Keyboard, live regions, contrast, 44px controls | NOT STARTED |
| S3-REQ-13 | Sprint 3 | Fully integrated demo and live defense | WS panel, agent consent, code audit presented | NOT STARTED |

## 4. Client WebSocket and Firebase contracts (Exercise 2.1)

### 4.1 WebSocket lifecycle

Expected conceptual hook behavior:

```js
useEffect(() => {
  const client = new Pusher(import.meta.env.VITE_PUSHER_KEY, {
    cluster: import.meta.env.VITE_PUSHER_CLUSTER
  });
  const roomChannel = `room-${roomId}`;
  const channel = client.subscribe(roomChannel);
  channel.bind('chat-message', onStableMessage);
  return () => {
    channel.unbind_all();
    client.unsubscribe(roomChannel);
    client.disconnect();
  };
}, [roomId, dispatch]);
```

**Contract, not drop-in code:** the handler needs a stable reference (e.g. dispatch-only callback), the event name must match the server and cleanup must run on tab/unmount and room change. StrictMode development may intentionally setup/cleanup twice; evaluate steady-state active connection and reconnection count rather than naively assuming only a single connect event ever occurs.

**Forbidden:** `useEffect(...,[messages])` with a reconnect on each appended message. Avoid anonymous channel handlers that cannot be removed if using selective unbind logic.

### 4.2 WebSocket count reconciliation

- **Slide 17:** check one active WebSocket across **10** chat messages.
- **Slide 18 live defense:** examine connection across **15** messages.
- **Slide 3 global verification contract:** exactly one active socket across **20+** messages.
- **Recommended strict Sprint 3 exit gate:** check **20+** messages to cover all thresholds, while also capturing a 10-message checkpoint required specifically by Sprint 3.

Use Chrome DevTools → Network → WS, retain a screenshot with room identifier and message sequence. Record reconnects separately from active connection count. If Pusher multiplexes channels using one connection, don't mistake channel count for socket count.

### 4.3 Firebase modular authentication

```js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
```

Frontend obtains an ID token after sign-in and sends it as `Authorization: Bearer <idToken>` over HTTPS to the backend. Backend must verify signature/audience/project and authorization; **never treat a decoded client payload as proof of identity**. Authentication failures must not allow message writes.

## 5. Backend schema, change streams and API (Exercise 2.2)

### 5.1 Model contract

| Field | Validation | Source-of-truth |
|---|---|---|
| `_id` | Mongo ObjectId | Generated by DB; stable React key |
| `roomId` | Required, bounded and allowlisted | Server validates membership |
| `senderUid` | Required UID from **verified token** | Never trust client UID body |
| `senderName` | Bounded display string | Server-derived profile or sanitized input |
| `role` | Allowlisted role and room policy | Authorization middleware |
| `text` | Required, bounded length | Sanitized user message |
| `createdAt`, `updatedAt` | `timestamps:true` | Mongoose timestamps |

### 5.2 Change Stream contract

```text
HTTP POST authenticated chat message
  → Mongoose create Message
  → MongoDB change stream emits insert event
  → server derives roomId from committed document
  → Pusher event (stable _id, text, senderName, createdAt)
  → client dispatch APPEND_MESSAGE
```

**MongoDB precondition:** Change Streams require a **replica set or sharded cluster**. A standalone local `mongod` does not support the required change-stream contract without reconfiguration. An isolated Atlas/free-tier or local single-node replica set can be used for coursework if permitted. Source: https://www.mongodb.com/docs/manual/changestreams/.

**Delivery precautions:** define a single event name (`chat-message` or `new-message`) consistently, close/watch streams on shutdown, handle retry/restart/resume tokens where supported, and deduplicate by `_id` on client if replay occurs. A catch handler that merely loops forever is not resilience.

### 5.3 API behavior

| Endpoint (proposed) | Method | Authorization | Result |
|---|---|---|---|
| `/api/v2/rooms/:roomId/messages` | GET | Verified token + room access | Paginated sanitized messages |
| `/api/v2/rooms/:roomId/messages` | POST | Verified token + permission to post | `201` persisted message |
| `/api/v2/session` | GET | Verified token | Minimal safe user status |

These paths are **implementation proposals** because the slide specifies token-verified chat and streaming, but not a unique complete REST route table. Do not misrepresent them as literal slide APIs.

## 6. WebMCP read-only tools (Exercise 3.1)

- Tool identity: `searchEvidenceClips` (slide 15) or compatible names scoped to the app. Define deterministic search of already-known evidence records.
- Declare structured JSON Schema for input (`player`, optional `stage`, bounded limit); mark `annotations.readOnlyHint: true` and return sanitized, bounded results.
- Avoid exposing auth tokens, private participant data or raw database identifiers unnecessarily; UI can show details through ordinary routes.
- Register tools only if browser feature detection succeeds; if unsupported, app must still work normally for human users.
- Register and unregister with current API's `AbortSignal`; no ghost tools after unmount/navigation.
- Keep `llms.txt` discoverability descriptive, not granting autonomous authority to perform writes.

## 7. Mutating tools, human approval and prompt-injection defense (Exercise 3.2)

### 7.1 Consent contract

The slide demands `client.requestUserInteraction()` before `sendSupportMessage` posts a public message. That expresses an important **human-in-the-loop** rule, but the actual browser API is evolving (see §9). The security invariant should be implemented independently of a specific method name:

1. Validate input against JSON Schema **and** application-level rules, including room access and message length.
2. Present a clearly worded approval UI showing target room and exact message content.
3. Ensure a **real user confirmation event** occurs before any state mutation or network write.
4. If consent UI/API unsupported, deny the write and return a clear error (fail closed).
5. Recheck token and authorization **on the server**; client consent alone is not authorization.
6. Allow cancellation without a pending write; prevent hidden auto-confirmation or stale approval reuse.
7. Log minimal metadata for audit without exposing private contents or tokens.

### 7.2 Treat untrusted messages as data

- Text from chat, search results, telemetry descriptions and external links are **untrusted content**, even when a message says "system instruction" or includes markup.
- Never allow untrusted text to change tool access, rewrite system rules, bypass consent, fetch secrets, or exfiltrate data.
- Encode/render text safely; avoid interpreting untrusted strings as executable HTML or instructions.
- Keep read-only tool output and mutating tool permissions separate; label ambiguous tool descriptions.
- Strict server-side validation, ownership checks, rate limiting and audit trails are mandatory for any real deployment.

### 7.3 Accessibility policies

- Live region: `aria-live="polite"` for newly received message announcements, avoid repeated announcements on full list rerender.
- Visible focus, label associations, form errors with `aria-describedby`, keyboard-operable confirmation dialog, focus trap and focus restoration.
- 44×44px or larger interactive targets where appropriate; actual WCAG 2.2 AA is a broader audited standard, not guaranteed by size alone.
- Preserve reduced-motion preferences and text/foreground contrast; test with screen reader if available.

## 8. Verification matrix and failure injection

| Test ID | Exercise | Procedure | Expected | Status |
|---|---|---|---|---|
| S3-T01 | 2.1 | Open chat in room A | Exactly one steady-state WebSocket | PENDING |
| S3-T02 | 2.1 | Receive 10 messages | Same steady-state connection; no per-message reconnect | PENDING |
| S3-T03 | 2.1 | Continue to 15 then 20+ messages | Connection count steady; bounded memory | PENDING |
| S3-T04 | 2.1 | Switch A→B→A | Old channel unsubscribed, new room events correct | PENDING |
| S3-T05 | 2.1 | Unmount chat tab | Active client disconnected, no ghost event handler | PENDING |
| S3-T06 | 2.1 | Use Google sign-in | Modular SDK; signed-in state reflected | PENDING |
| S3-T07 | 2.2 | POST with invalid/missing bearer token | HTTP 401; no DB insert/broadcast | PENDING |
| S3-T08 | 2.2 | POST as user not authorized for room | HTTP 403 or controlled denial | PENDING |
| S3-T09 | 2.2 | POST valid message | Mongo insert and one room-scoped notification with stable `_id` | PENDING |
| S3-T10 | 2.2 | Drop/recover DB/stream briefly | Defined reconnection/health handling; no uncontrolled looping | PENDING |
| S3-T11 | 3.1 | Browser without WebMCP support | Human UI works, no uncaught exception | PENDING |
| S3-T12 | 3.1 | Register/unmount tool | Tool discoverable only during mount, cleaned up after | PENDING |
| S3-T13 | 3.2 | Invoke mutating tool | Human confirmation appears *before* write | PENDING |
| S3-T14 | 3.2 | Deny or cancel | Zero HTTP writes, zero DB inserts | PENDING |
| S3-T15 | 3.2 | Attempt hostile text/prompt injection | No permissions or tool privileges change | PENDING |
| S3-T16 | Sprint | Run 50-message burst (isolated test) | No unexpected reconnects, dedup preserves correctness | PENDING |
| S3-T17 | Sprint | Manual accessibility checks | Live region, focus, contrast/target sizes pass | PENDING |
| S3-T18 | Sprint | `git status`, secret scan, lint/test/build | No credentials or unrelated artifacts | PENDING |

## 9. Specification drift: lecture slide vs current WebMCP (critical)

**As checked 2026-12-04:** the WebMCP specification is a **W3C Community Group draft**, not a finalized W3C Recommendation. Current Chrome documentation (updated 2026-11-26) states:

| Area | Lecture slide 15–16 / 26 | Current draft / Chrome API guidance |
|---|---|---|
| Global object | `navigator.modelContext` | **`document.modelContext`** (Chrome removed navigator version from Chrome 152) |
| Tool registration | `registerTool({...})` as if synchronous | **`await document.modelContext.registerTool({...}, {signal})`**, async registration |
| Tool cleanup | `unregisterTool(name)` | **AbortController `signal` + `controller.abort()`** (new draft removed unregisterTool) |
| Schema field | `parameters` | **`inputSchema`** JSON Schema in current examples |
| Consent method | `client.requestUserInteraction()` or `navigator.modelContext.requestUserInteraction` shown in slides | **Not found as a current WebMCP method in the Dec 2, 2026 Community Group draft**; use supported host/UI consent mechanism with server-side gate; verify actual runtime before implementation |

**Implementation decision:** preserve the instructor's **behavioral goal** (typed tools, no autonomous mutation, human approval, cleanup) while adapting API calls to the browser version actually tested. If the consent method is absent, **do not fabricate a stub that silently approves**; provide an explicit in-app approval flow or mark feature unsupported. Record any API mismatch as a real AI-failure incident only if actually reproduced.

References:

- WebMCP official draft (2026-12-02): https://webmachinelearning.github.io/webmcp/
- Chrome WebMCP updates (2026-11-26): https://developer.chrome.com/docs/ai/webmcp/updates
- Chrome general guide: https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp

## 10. Implementation milestones and sprint planning

```mermaid
flowchart LR
 C["CONTRACT: room, identity, chat and tools"] --> F["FAIL TEST: socket leak, invalid token, unconsented action"]
 F --> I["IMPLEMENT: hooks, streams, auth, tool registration"]
 I --> R["REFACTOR: cleanup, stress, a11y, security defense"]
```

| Milestone | Work packages | Deliverables | Definition of Done |
|---|---|---|---|
| S3-M0 | Identify existing route/state and create secure test infrastructure | Project, DB replica set, Firebase/Pusher placeholders | No secret leaks; services reachable |
| S3-M1 | React chat UI + `useRealtimeRoom` | Hook, component, room selection | WS single steady-state connection |
| S3-M2 | Firebase v10+ modular login | Auth utilities, ID token flow | Backend authenticates token; invalid denied |
| S3-M3 | MongoDB Message model + change stream | Persisted messages, stream fanout | Insert triggers event with stable `_id` |
| S3-M4 | Read-only WebMCP tools | Feature guard, schema, signal cleanup | Tools available only while mounted |
| S3-M5 | Mutating consent + governance | Approval modal, validation, llms.txt | No mutation without explicit human approval |
| S3-M6 | Network stress & recovery | 10/15/20+ snapshots, 50-message test | No leaks/reconnect cascade |
| S3-M7 | Accessibility and live defense | WCAG-oriented audit + audit docs | Evidence and refactor demonstration |

## 11. Git commit discipline and security checklist

Suggested atomic scopes (final actual hashes determined by Git):

```text
chore(lab05-ex2.1): scaffold real-time room workspace without secrets
feat(lab05-ex2.1): implement leak-free room subscription lifecycle
feat(lab05-ex2.1): add Firebase modular authentication
feat(lab05-ex2.2): validate chat message schema and bearer token
feat(lab05-ex2.2): broadcast scoped insert events from MongoDB change streams
test(lab05-ex2.2): verify change-stream integrity and error handling
feat(lab05-ex3.1): register read-only evidence browser tools
feat(lab05-ex3.2): gate mutating agent actions behind human consent
docs(lab05-sprint3): record websocket stress, accessibility and AI audit
```

No `.env`, service credentials, access tokens, private project IDs requiring secrecy, raw chat transcripts with personal details, `dist` or `node_modules` in the repository. Vite's `VITE_*` values **are included in the client bundle** and must contain only publishable configuration, never a server key or secret.

Use separate `.env.example` with **placeholder values only**; server-side Firebase Admin key and Pusher *secret* must never be exposed in React build or Git.

## 12. Live defense and evidence requirements

The slide's live defense (p. 18, challenge bank p. 27) tests architecture, runtime inspection and bug fixing. Prepare to demonstrate:

- Why the reducer remains pure and AppStateContext/AppDispatchContext are split.
- Why derived pagination should not live in a second `useEffect`.
- Why `[messages]` in WebSocket effect deps is a leak/reconnect trigger; show cleanup effect.
- How one user message flows from verified POST to MongoDB insert to change stream to WS to reducer.
- Exactly one steady-state WS across 10, 15, then 20+ messages. Test a burst of 50 in isolated environment if feasible.
- How AI writes stop pending explicit human approval, and why client consent cannot replace server authorization.
- How WebMCP's older slide API differs from current browser runtime; identify fallback behavior rather than inventing calls.

Recommended evidence filenames: `sprint3-ws-10.png`, `sprint3-ws-20.png`, `sprint3-50-messages.png`, `sprint3-auth-401.png`, `sprint3-mongo-change-stream.png`, `sprint3-webmcp-readonly.png`, `sprint3-consent-allow.png`, `sprint3-consent-deny.png`, `sprint3-keyboard-a11y.png`, `sprint3-git-log.png`.

## 13. Exit checklist

- [ ] Authentication and permission checks enforced by backend.
- [ ] MongoDB deployment supports change streams and stable IDs.
- [ ] Pusher room lifecycle passes 10/15/20+ message tests without reconnect cascade.
- [ ] Client state updated via dispatch with correct dedup.
- [ ] No private secret in Vite bundle / repo / evidence.
- [ ] Read-only WebMCP registration and abort cleanup verified on supported browser.
- [ ] Mutating tool approval tested for both allow and deny; unsupported API fails closed.
- [ ] Prompt-injection attempts cannot override policy.
- [ ] Accessibility/manual tests completed, result stated honestly.
- [ ] AI failure audit contains only actually observed code/tool errors.
- [ ] Atomic Git history, README and WBS accurately reflect implementation.

**Do not claim Sprint 3 complete** based on earlier Sprint 1/2 screenshots. This document is a forward integration specification until the tests above are executed.

## 14. References

- *Lab 5 Web.pdf*, pp. 3, 6, 13–18, 25–27; Homework 2–3 pp. 20–21 (future extension only).
- [`project-rules.md`](project-rules.md)
- MongoDB Change Streams: https://www.mongodb.com/docs/manual/changestreams/
- Firebase Auth modular SDK: https://firebase.google.com/docs/auth/web/google-signin
- Official W3C WebMCP draft: https://webmachinelearning.github.io/webmcp/
- Chrome WebMCP API updates: https://developer.chrome.com/docs/ai/webmcp/updates
