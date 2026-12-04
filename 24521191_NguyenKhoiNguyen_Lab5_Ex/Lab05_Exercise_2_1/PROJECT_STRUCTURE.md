# Project Structure — Lab05 Exercise 2.1

## Architecture

```mermaid
flowchart TD
    App[React Router App] --> Chat[ChatWorkspace /chat]
    Chat --> State[AppStateContext]
    Chat --> Dispatch[AppDispatchContext]
    Chat --> Hook[useRealtimeRoom roomId]
    Hook --> Transport[connectRoom]
    Transport --> Pusher[Pusher Channels public room-roomId]
    Chat --> Auth[FirebaseAuthPanel]
    Auth --> FB[Firebase Auth Google popup]
    Hook --> Dispatch
    Dispatch --> Reducer[Pure appReducer]
```

## New files

| File | Responsibility |
|---|---|
| `src/realtime/connectRoom.js` | Injectable Pusher lifecycle helper; subscribes/binds and idempotently cleans up |
| `src/hooks/useRealtimeRoom.js` | React subscriber hook; closes on room change/unmount; dispatches normalized messages |
| `src/lib/firebase.js` | Firebase modular configuration with safe unconfigured fallback |
| `src/components/lab5/FirebaseAuthPanel.jsx` | User-initiated Google sign-in/sign-out and auth-state observation |
| `src/components/lab5/ChatWorkspace.jsx` | Room selector, connection status, message list (`_id` keys) |
| `src/chat.css` | Accessible mobile-first styles and focus states |
| `tests/realtimeConnection.test.mjs` | Simulated 20-event transport / teardown unit tests |
| `.env.example` | Public client configuration placeholders (never real secrets) |

## Inherited modules

Existing `src/App.jsx`, reducer/contexts, Reels, Mongoose backend, tests, and public video assets from Exercise 1.2 must remain unchanged unless explicitly patched. Exercise 2.1 **does not** create the server's Change Stream or verify Firebase JWTs. Those are Exercise 2.2.

## Real-Time Lifecycle

1. `ChatWorkspace` reads `activeRoom` and calls `useRealtimeRoom(roomId)`.
2. Hook creates client and subscribes once on mount or room change.
3. Pusher `chat-message` event is checked, normalized, and dispatched to reducer.
4. React renders text nodes only; incoming chat content is untrusted and never executed or inserted as HTML.
5. Cleanup unbinds event, unsubscribes channel and disconnects socket.
6. The frontend cannot be considered live until Pusher and Exercise 2.2 backend are both configured.
