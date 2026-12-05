# PROJECT STRUCTURE — Lab04 Homework 03

```text
24521191_NguyenKhoiNguyen_Lab4_Hw/
├── project-rules.md                 # inherited shared governance
├── HOMEWORK_ROADMAP.md              # inherited shared plan
├── Lab04_Homework_1/                # untouched Gallery
├── Lab04_Homework_02/               # untouched Swipe Deck
└── Lab04_Homework_03/               # new FULL-STACK Tribunal
    ├── src/
    │   ├── App.jsx                 # inherited routes + /dossiers, /dossier/:playerID
    │   ├── gallery/                # inherited HW1
    │   ├── swipe/                  # inherited HW2
    │   ├── form/                   # inherited Lab04 exercise
    │   └── tribunal/
    │       ├── FairPlayAppealPortal.jsx
    │       ├── DossierView.jsx
    │       ├── AppealFormContext.js
    │       ├── AppealForm.jsx
    │       ├── useAppealSlaTimer.js
    │       ├── tribunalApi.js
    │       └── tribunal.css
    ├── shared/
    │   └── tribunalContracts.mjs    # SAME pure logic shared with Express
    ├── tests/
    │   ├── galleryState.test.mjs    # inherited
    │   ├── swipeDeck.test.mjs       # inherited
    │   └── tribunalContracts.test.mjs
    ├── server/
    │   ├── .env.example            # safe; private .env ignored
    │   ├── package.json
    │   ├── src/
    │   │   ├── app.js              # inherited app + tribunal router
    │   │   ├── server.js           # inherited MongoDB boot
    │   │   ├── seed.js             # inherited swipe profiles
    │   │   ├── seedTribunal.js     # Himass/TanVuu demo seed
    │   │   └── tribunal/
    │   │       ├── models.js       # Mongoose Dossier + Appeal
    │   │       ├── store.js        # lean queries, insertion
    │   │       └── routes.js       # REST + parity validation
    │   └── test/
    │       ├── swipeApi.test.mjs   # inherited
    │       └── tribunalApi.test.mjs # HTTP fake-store status contracts
    ├── evidence/
    │   ├── README.md
    │   └── screenshots/
    ├── TASK_DECOMPOSITION.md
    ├── PROJECT_STRUCTURE.md
    ├── AI_FAILURE_AUDIT.md
    └── README.md
```

## Data flow

1. React Router v7 extracts `:playerID` via `useParams`, requests `GET /api/dossiers/:playerID` (AbortController cleanup).
2. Express checks ID, queries MongoDB via `.lean()`, responds with dossier, latest appeal and `serverNow` ISO timestamp.
3. The client computes a *derived* disproportion metric using `useMemo` without mutating the dossier.
4. The form provider holds local values, touched flags and submission state. `validateAppeal(values)` is invoked synchronously during render; the server imports the **same pure contract** for parity.
5. On submit, Express prevents client-supplied `status`, `playerID`, `caseID` and `submittedAt`, checks deadline and saves a new appeal via Mongoose.
6. The clock hook uses absolute `dueAt` + server offset, and refreshes offset when the document becomes visible; it never decrements a local counter by one second.

## Security & performance boundaries

This is a classroom demo, **not a production identity-secured tribunal**. It has backend validation, output encoding by JSX and small JSON payload limits, but does not have logged-in player authorization, throttling, secure session, CSRF controls or transactional concurrency guarantees. Frontend uses no hardcoded Mongo URI; real DB connection string is in private `server/.env`.
