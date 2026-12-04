# Project Structure & Architecture — Lab05 Exercise 1.2

## 1. Planned tree

```text
Lab05_Exercise_1_2/
├── src/                            # Inherited React 19 app
│   ├── components/lab5/
│   │   ├── ReelCard.jsx           # IntersectionObserver + playback + EndorseButton
│   │   ├── ReelsFeed.jsx          # GET reels, AbortController, state update
│   │   └── EndorseButton.jsx      # PATCH request, loading and error status
│   └── reels.css                  # Existing styles + endorsement controls
├── public/videos/                # Existing demo videos from Ex1.1
├── vite.config.js                # Proxy /api to localhost:5000
├── server/
│   ├── .env.example               # Safe example; never commit .env
│   ├── package.json
│   ├── src/
│   │   ├── app.js                 # Express app, health/error middleware
│   │   ├── server.js              # MongoDB connection and listener
│   │   ├── seed.js                # Idempotent sample data
│   │   ├── models/EvidenceReel.js # Numeric endorsements
│   │   └── routes/reels.js        # GET/PATCH endpoints
│   └── test/reels.test.mjs        # 30-concurrent-request integration
├── tests/                         # Inherited pure reducer/pagination/form tests
├── TASK_DECOMPOSITION.md
├── PROJECT_STRUCTURE.md
├── AI_FAILURE_AUDIT.md
└── README.md
```

## 2. Data flow

```mermaid
sequenceDiagram
  participant U as Human
  participant R as React ReelsFeed
  participant V as Vite /api proxy
  participant E as Express 5
  participant M as MongoDB
  R->>V: GET /api/v2/reels
  V->>E: Proxy GET
  E->>M: find().sort({seedKey:1})
  M-->>R: Reel documents with _id
  U->>R: Click Endorse
  R->>V: PATCH /api/v2/reels/:id/endorse
  V->>E: Proxy PATCH
  E->>M: findByIdAndUpdate({_id}, {$inc:{endorsements:1}})
  M-->>R: Updated document (new:true)
  R-->>U: Display updated count
```

## 3. Core contracts

| Module | Contract | Notes |
|---|---|---|
| EvidenceReel | title, seedKey, player, videoUrl, fps, verticalRecoilDeg, numeric endorsements | seedKey is a reproducible fixture key; MongoDB `_id` identifies resource |
| GET reels | `GET /api/v2/reels` -> JSON array | Sorted seedKey, real ObjectId keys |
| PATCH endorse | `PATCH /api/v2/reels/:id/endorse` -> updated document | Only server-owned +1; 400 malformed, 404 missing |
| EndorseButton | `clip`, `onEndorsed(updated)` | No optimistic increment; uses authoritative response |
| ReelsFeed | zero-argument React component | Fetch via AbortController, displays errors |

## 4. Atomicity and validation caution
MongoDB `$inc` is atomic per document. Mongoose `runValidators: true` does NOT run path validators for `$inc`. `min: 0` still defines model constraints for validated document writes; the API only permits +1 increments. This exercise does not provide voter-level idempotency or abuse protection.

## 5. Evidence needed
- Server `GET /api/health` and real GET reels JSON.
- 30 concurrent PATCH responses and exact delta.
- Browser Endorse before/after UI.
- Video autoplay and offscreen pause retained.
- Frontend tests/lint/build and backend `npm test`.
