# LAB04 Homework 02 — Project Structure & Architecture

## 1. Folder layout

```text
24521191_NguyenKhoiNguyen_Lab4_Hw/
├── project-rules.md                 # Shared governance; do not overwrite
├── HOMEWORK_ROADMAP.md              # Shared roadmap from Homework 1
├── Lab04_Homework_1/                # Preserved original photo gallery
└── Lab04_Homework_02/
    ├── index.html
    ├── vite.config.js               # /api proxy -> :5002
    ├── package.json                 # Inherited React/Vite + oxlint
    ├── src/
    │   ├── App.jsx                  # /swipe default; preserves /gallery /people /validation
    │   ├── swipe/
    │   │   ├── SwipeDeck.jsx        # Accessible pointer/keyboard presentation
    │   │   ├── deckLogic.js         # Pure score, gesture, queue calculations
    │   │   ├── useSwipeSession.js   # Fetch, POST, Undo, session storage
    │   │   ├── api.js               # JSON request helpers
    │   │   └── swipe.css            # Mobile-first styling
    │   └── [inherited gallery/form/people]
    ├── tests/
    │   ├── swipeDeck.test.mjs
    │   └── [inherited tests]
    ├── server/
    │   ├── .env.example
    │   ├── package.json
    │   ├── src/
    │   │   ├── app.js               # Testable Express factory
    │   │   ├── server.js            # URI guard, DB connection, listener
    │   │   ├── seed.js              # Idempotent upsert demo profiles
    │   │   ├── core/swipeContracts.js
    │   │   ├── data/seedProfiles.js
    │   │   ├── models/{Profile,Swipe}.js
    │   │   └── store/mongooseStore.js
    │   └── test/
    │       ├── swipeContracts.test.mjs
    │       └── swipeApi.test.mjs
    ├── TASK_DECOMPOSITION.md
    ├── PROJECT_STRUCTURE.md
    ├── AI_FAILURE_AUDIT.md
    └── README.md
```

## 2. Architecture

```mermaid
flowchart TD
  K["Keyboard/Pointer input"] --> U["SwipeDeck React component"]
  U --> H["useSwipeSession"]
  H --> L["deckLogic: derive score / next card"]
  H --> F["fetch wrapper /api"]
  F --> V["Vite dev proxy :5002"]
  V --> E["Express 5 routes"]
  E --> R["MongooseStore"]
  R --> M[("MongoDB: Profiles, Swipes")]
```

## 3. API contract

| HTTP | Route | Inputs | Success | Failure |
|---|---|---|---|---|
| GET | `/api/health` | none | 200 `{status:"ok"}` | n/a |
| GET | `/api/profiles` | none | 200 profile list sorted by order | 500 |
| GET | `/api/swipes?sessionId=<uuid>` | UUID query | 200 current history | 400 invalid UUID |
| POST | `/api/swipe` | `{sessionId, profileId, direction}` | 201 saved swipe | 400 invalid, 409 out-of-order |
| DELETE | `/api/swipes/:id?sessionId=<uuid>` | Mongo ObjectId + UUID | 200 `{deletedId}` | 400 invalid, 404 empty, 409 non-LIFO |

### Design decisions

- `sessionId` stored locally only to group a demo user's swipes; **it is not authentication**. This academic demo must not be exposed as a production multiuser service without authentication and authorization.
- `action` is computed by the server from `direction`, never trusted from client. `left -> PASS`; `right` and `up -> LIKE`.
- Score recalculated solely from saved history to avoid derived-state drift.
- POST failure does not update UI state, so queue and backend remain consistent.
- Undo deletes on server first, then removes the final local entry.
- Reload invokes `Promise.all([GET profiles, GET swipes])`; requests use AbortController cleanup.
- `MongoStore` checks expected next card before saving. This provides deterministic sequencing for the single-client demo; concurrent requests from independent tabs still require production-grade transaction/idempotency hardening.
- Profile and Swipe collections use Mongoose 8 async/await; data reads use `.lean()` to avoid unnecessary hydration.

## 4. Accessibility

- Keyboard-operable swipe stage (`tabIndex=0`); `ArrowLeft/Right/Up/Backspace` mappings.
- Buttons have visible labels, at least 44px height, strong focus-visible outlines, and disabled state while requests are pending.
- Do not hijack shortcuts while focus is inside editable elements.
- `role=status` notices and `role=alert` error messages; no alert() or unlabelled icon-only buttons.
- Native scrolling outside the card and reduced-motion CSS support.

## 5. Test scope and limitations

Pure JS tests exercise score, directional mapping, queue/Undo derivation, pointer threshold. Server route tests inject an in-memory fake store; they **do not prove** real MongoDB availability. MongoDB seed / persistence and actual pointer mobile behavior need manual integration tests.
