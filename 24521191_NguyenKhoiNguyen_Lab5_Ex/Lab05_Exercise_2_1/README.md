# Lab05 — Exercise 2.1: Real-Time Frontend & Firebase Modular Auth

## Objective

Fix legacy WebSocket reconnection/leak patterns using React 19, Pusher Channels and a cleanup-safe `useRealtimeRoom(roomId)` hook. Replace Firebase v8 namespaced APIs with the modern modular web SDK. This is the read-only client-side stage; persistent messages and server-side JWT verification come in Exercise 2.2.

## Technology

React 19 + Vite 8 + React Router v7 + existing split contexts/reducer + `pusher-js` + Firebase modular SDK.

## Setup

See [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for staged instructions. Install `pusher-js` and `firebase`, copy provided patch files, update reducer and route. Create a local `.env` from `.env.example`. Run:

```powershell
npm run test
npm run lint
npm run build
npm run dev
```

Open `/chat`. Without real client config, the UI explicitly reports **not configured**; it does not simulate successful live messaging.

## User Flows

- Select room (Community Appeal / Evidence Review).
- Observe read-only room messages with stable MongoDB `_id` keys.
- Sign in with Google when Firebase is configured.
- Return to inherited Evidence Dashboard and previous Lab04 routes.

## Verification Limits

Mock tests prove local subscription/cleanup logic, **not** that there is exactly one live Pusher WebSocket under actual network conditions. Exercise 2.2 is required to generate authenticated messages and database-backed events.

## Governance

`TASK_DECOMPOSITION.md`, `PROJECT_STRUCTURE.md`, `AI_FAILURE_AUDIT.md`, and shared `../project-rules.md`. Update each document after real tests. Use only authentic error reports.
