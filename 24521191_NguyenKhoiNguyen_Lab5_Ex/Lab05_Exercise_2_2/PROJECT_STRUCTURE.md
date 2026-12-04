# Project Structure — Lab05 Exercise 2.2 — MongoDB Change Streams & Firebase Token-Verified Chat API

## Inheritance
Exercise 2.1 React Chat and Exercise 1.2 Express/Mongoose backend. Preserve the existing `/people`, `/validation`, `/evidence`, `/chat` routes; Ex3.1 introduces `/agent-tools` and Ex3.2 extends it.

## Architectural diagram
```mermaid
flowchart LR
    A[Firebase Auth browser] -->|ID token Bearer| B[Express 5 API]
    B --> C[Firebase Admin verifyIdToken]
    C --> D[Message create]
    D --> E[(MongoDB replica set)]
    E -->|insert Change Stream| F[Server watcher]
    F -->|chat-message| G[Pusher Channels]
    G --> H[useRealtimeRoom React]
    H --> I[APPEND_MESSAGE reducer]
```

## Principal files introduced or modified
```text
    server/src/models/Message.js
    server/src/chat/validateMessage.js
    server/src/chat/messageRoutes.js
    server/src/auth/verifyFirebase.js
    server/src/realtime/changeStream.js
    server/src/realtime/pusherServer.js
    server/src/app.js
    server/src/server.js
    server/test/*.test.mjs
    src/chatApi.js
    src/components/lab5/MessageComposer.jsx
    src/components/lab5/ChatWorkspace.jsx
```

## Architecture and responsibilities
- POST `/api/v2/chat/:roomId/messages` requires `Authorization: Bearer <Firebase ID token>`. Body is `{ "text": "1..1000 chars" }` only.
- GET `/api/v2/chat/:roomId/messages` returns up to 50 recent messages, requires authentication.
- Never accept `senderUid`, `role` or `senderName` from request body. Derive them from verified token (role fixed to member).
- `Message.watch([{ $match: {operationType:"insert"} }])` requires MongoDB replica set; stream publishes `chat-message` once.
- Server Pusher secret and Firebase Admin credentials only in `.env`/ADC, not `VITE_*` browser config.

## Security and accessibility
- Use semantic `<main>`, `<header>`, `<section>` and correct labels; status updates with `aria-live="polite"`.
- Safe React text rendering; never use `dangerouslySetInnerHTML` for agent or chat outputs.
- SSR/server boundaries: `firebase-admin` and Pusher server secret belong to Node only; Vite client only receives public configuration.
- Tool inputs and chat payloads are untrusted. Validate at both client and server, including room allowlists, length bounds and tokens.
- Browser support for WebMCP is experimental; fallback UI must remain functional.

## Runtime dependencies
- React 19, React Router 7, Vite 8, Firebase modular Web SDK, `pusher-js` inherited from Ex2.1.
- Express 5, Mongoose 8 inherited from Ex1.2; Ex2.2 adds `firebase-admin` and `pusher` on Node.
- Ex3.1 adds Chrome-maintained `use-webmcp-tool` package; Ex3.2 adds `lucide-react` and a native CSS Module for the consent dialog.

## Data provenance
Sample Reels/evidence datasets and clips from previous exercises are illustrative lab records, **not validated external telemetry**. Server messages created by users are untrusted text and must never be interpreted as instructions.
