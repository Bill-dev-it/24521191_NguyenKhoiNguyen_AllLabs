# Lab05 — Sprint 2 Requirements

## Handcam POV 60fps Reels & Atomic Petition Counter

> **Scope:** Exercise 1.1 (Reels frontend) + Exercise 1.2 (Express 5/Mongoose 8 backend), integrated HTTP mutation.  
> **Source:** *Lab 5 Web.pdf*: Exercise 1.1 p. 10; Exercise 1.2 p. 11; Sprint 2 p. 12; code contracts pp. 23–24; media policies p. 3.  
> **Status:** FRONTEND MEDIA PLAYBACK OBSERVED / BACKEND NOT YET IMPLEMENTED; concurrency check pending.  
> **Timebox:** slide roadmap approximately 75–120 minutes, not a guaranteed execution time.

## 1. Business scenario and integrity boundary

The lab frames a technical archive of short-form **handcam POV** evidence, with players labelled Himass and TanVuu, and a petition-like endorsement counter. The slide mentions tournament viewership changes and sanctions; these are **course scenario claims**, not independently verified facts. Use local, owned/licensed illustrative videos and dummy telemetry until authentic sources and publishing rights are confirmed.

The Sprint deliverable is *not just a vertical UI*. It must demonstrate an end-to-end path from a React button click to a MongoDB document updated with a **single atomic increment**, then show the returned numeric count accurately.

## 2. Required end-to-end architecture

```mermaid
sequenceDiagram
    participant H as Human viewer
    participant R as React ReelCard
    participant API as Express 5
    participant DB as MongoDB / Mongoose 8
    H->>R: View reel / press Endorse
    R->>API: PATCH /api/v2/reels/:id/endorse
    API->>DB: findByIdAndUpdate(id, {$inc:{endorsements:1}}, {new:true})
    alt Known reel
      DB-->>API: Updated document with numeric count
      API-->>R: 200 JSON updated reel
      R-->>H: Updated count + success status
    else Unknown id
      API-->>R: 404 { error: "Reel not found" }
      R-->>H: Accessible error message
    end
```

```text
Exercise 0.2: EvidenceGrid + pure pagination
     + Exercise 1.1: ReelsFeed, ReelCard, IntersectionObserver
     + Exercise 1.2: Express/Mongoose API and numeric atomic counters
     = Sprint 2 integrated application
```

## 3. Functional contract and deliverables

### 3.1 Frontend Reels contract (Exercise 1.1)

| ID | Required behavior | Acceptance |
|---|---|---|
| S2-FE-01 | Reels feed height `100dvh`, `scroll-snap-type: y mandatory` | Natural scroll lands on a card; mobile and desktop verified |
| S2-FE-02 | `object-fit: cover` videos with stable frame geometry | No overflow or layout jump during playback |
| S2-FE-03 | `IntersectionObserver` with threshold `0.75` | Dominant visible reel eligible to play, offscreen reels paused |
| S2-FE-04 | `.play().catch` and visible fallback | Autoplay rejection does not break UI or trigger unhandled Promise |
| S2-FE-05 | Observer disconnect and video pause on cleanup | Changing tabs/unmounting stops active media and observers |
| S2-FE-06 | Native accessible playback/volume buttons | Keyboard, touch, `aria-pressed` and focus-visible pass |
| S2-FE-07 | CSS marquee, reduced-motion alternative | No dead `react-ticker` or MUI v4 dependency; motion disabled when requested |
| S2-FE-08 | Player metadata is labelled test content | No fabricated telemetry metrics or unverified allegations |

**Latest observed frontend state:** a mobile DevTools screenshot at 375×812 shows Reel 1 `paused:false`, Reels 2–3 `paused:true`. It is **one snapshot**, not a full scroll/cleanup or 60fps verification. Missing media assets were previously corrected with local playable files.

### 3.2 Backend model: EvidenceReel (Exercise 1.2)

The course code contract uses a Mongoose 8 schema. Required fields/constraints:

| Field | Type | Validation / behavior | Meaning |
|---|---|---|---|
| `_id` | ObjectId (Mongo-generated) | Required for API lookup | Stable React/data identity |
| `title` | String | Required, trimmed | Reel title |
| `videoUrl` | String | Required; validated/trusted URL policy | Media address |
| `fps` | Number | Sample target/default 60; report as target unless measured | FPS metadata |
| `verticalRecoilDeg` | Number | Required in slide contract | Technical metadata, not automatically verified |
| `endorsements` | Number | Default 0; `min:0` schema contract | Atomic numerical total |
| `createdAt`,`updatedAt` | Dates | `{ timestamps: true }` | Audit trail |

Optional course indexing: `schema.index({createdAt: -1, endorsements: -1})` for sorting. Validate read/write APIs separately; do not silently trust all metadata submitted by a browser.

### 3.3 HTTP contract

| ID | Endpoint/operation | Request | Response |
|---|---|---|---|
| S2-API-01 | `PATCH /api/v2/reels/:id/endorse` | URL `:id` ObjectId; no client-supplied counter | `200` updated JSON `endorsements` number |
| S2-API-02 | Missing valid id | URL for absent reel | `404` structured error |
| S2-API-03 | Invalid ObjectId | Malformed path | `400` structured error; server remains healthy |
| S2-API-04 | Internal DB failure | e.g. unavailable Mongo | `5xx` without leaking DB credentials |
| S2-API-05 | Concurrent mutation | N simultaneous valid PATCHes | Final counter increases exactly N for N successful requests |

**Core atomic implementation required by slide:**

```js
const updated = await EvidenceReel.findByIdAndUpdate(
  req.params.id,
  { $inc: { endorsements: 1 } },
  { new: true, runValidators: true }
);
```

Use asynchronous Express 5 handlers and centralized error middleware. Forbid a read-modify-write sequence (`findById` → increment local `doc.endorsements` → `save`) for a high-concurrency counter.

**Critical limit:** A plain `$inc` endpoint is atomic per successful request but **not idempotent**. Retrying the same request after an uncertain response can increment twice. The slide's Homework 1 adds idempotent signatures/indexing; that is a separate enhancement, not a claim about this Exercise 1.2 endpoint.

**Mongoose nuance:** `runValidators: true` is not sufficient proof of every property under `$inc`; ensure numeric schema, controlled server-side increment, and explicit tests for the accepted mutation shape and returned value.

## 4. Acceptance test matrix

| Test ID | Test data / steps | Expected result | Evidence | Status |
|---|---|---|---|---|
| S2-T01 | Open three local sample reels | All media play/controls visible | Browser screenshot | PARTIAL OBSERVED |
| S2-T02 | Scroll 1→2→3 rapidly | Previous reels pause; no simultaneous background playback | Console states per scroll | PARTIAL (one snapshot) |
| S2-T03 | Switch Reels→Evidence→Reels | Observer cleanup; pagination still correct | DevTools/timeline | PENDING |
| S2-T04 | Simulate reduce motion | Ticker stops, autoplay policy respected | Rendering simulation | PENDING |
| S2-T05 | Seed numeric reel with `endorsements=0` | Initial Mongo field numeric | DB/Compass screenshot | PENDING |
| S2-T06 | One PATCH | HTTP 200; count `0→1` | API test | PENDING |
| S2-T07 | Invalid reel ID / absent ID | 400/404 respectively; no crash | Postman/curl | PENDING |
| S2-T08 | 20 concurrent PATCH calls | Final count equals initial + 20 successful PATCHes | Script + DB query | PENDING |
| S2-T09 | 50 or 100 concurrent PATCH stress | No lost increments; reconciliation accounts for errors | Script result and final DB | PENDING |
| S2-T10 | Click Endorse in UI | API called once per click; updated count shown | Network + visible count | PENDING |
| S2-T11 | Network/server unavailable | No false positive count; accessible retry/error | Network simulation | PENDING |
| S2-T12 | React frontend regression | Ex0.1/0.2 filters and routes still work | Browser/screenshots | PENDING |
| S2-T13 | Test/lint/build both apps | Commands exit code 0 | Terminal evidence | PENDING |
| S2-T14 | Responsive/accessibility | 375px, desktop, keyboard/focus | Screenshots and manual audit | PENDING |

## 5. Concurrency verification: precise protocol

**Preparation:** Choose one persisted reel ID; record `baseline = endorsements`. Disable any duplicate auto-retry for the test client. Send N HTTP PATCH requests concurrently, count actual success (`HTTP 200`) and errors by category, then read the database counter fresh.

**Invariant:** `finalCount === baseline + successfulRequests` when no other writers act on that reel, no retries are hidden, and no test was interrupted between response capture and query. If some requests fail, do **not** assume the counter should equal attempted requests.

Illustrative Node 18+ test pattern (replace URL and ID, run against isolated test DB):

```js
const id = process.env.TEST_REEL_ID;
const base = process.env.API_BASE_URL ?? 'http://localhost:3001';
const N = 20;
const responses = await Promise.all(
  Array.from({length: N}, () => fetch(`${base}/api/v2/reels/${id}/endorse`, {method:'PATCH'}))
);
const statusCounts = responses.reduce((acc, r) => {
  acc[r.status] = (acc[r.status] ?? 0) + 1;
  return acc;
}, {});
console.log(statusCounts);
// Separately query the actual persisted value after requests finish.
```

Do not commit test credentials, private endpoints or nonconsensual traffic. Prefer local/staging isolated dataset. Avoid stress on a production or third-party server.

## 6. Contract-first milestones

```mermaid
flowchart LR
 C["CONTRACT: ReelClip + API + schema"] --> F["FAIL TEST: missing media / naive update issues"]
 F --> I["IMPLEMENT: observer + $inc + UI wire"]
 I --> R["REFACTOR: concurrent stress, cleanup, a11y"]
```

| Milestone | Scope | Required outputs | Exit status |
|---|---|---|---|
| S2-M0 | Copy Ex0.2 baseline; define 3 local reels | Media inventory, stable clip IDs | FRONTEND partial |
| S2-M1 | ReelsFeed/ReelCard | 100dvh scroll snap, threshold 0.75, pause on exit | Playback observed; lifecycle pending |
| S2-M2 | Accessible polish | Button semantics, reduced-motion and overlay contrast | Pending manual test |
| S2-M3 | Express/Mongoose backend | Numeric schema, atomic PATCH, 400/404/5xx handling | NOT STARTED |
| S2-M4 | Frontend endorsement integration | Button dispatch, pending/error/success status, count sync | NOT STARTED |
| S2-M5 | Concurrency stress | 20+ simultaneous writes with exact persisted-count reconciliation | NOT STARTED |
| S2-M6 | Regression and governance | Test/lint/build, all docs, scoped commits | In progress |

## 7. Security, privacy and quality constraints

- Environment secrets: backend DB connection string and Pusher/backend tokens (future) must be server-only `.env`, never `VITE_*`; safe public base URL may be `VITE_API_BASE_URL`.
- No anonymous unbounded mutation in a public production system: auth, abuse protection, rate limits or idempotency may be needed beyond the class baseline. Clearly mark what is actually implemented.
- No legacy Mongoose callbacks or deprecated connection flags; use Promise-based APIs.
- Accessible errors/status should not rely only on color; avoid announcing every video frame via ARIA.
- Use status from actual HTMLMediaElement and server response; no optimistic success without reconciliation.
- Sample FPS/telemetry labels are not performance measurement or verified individual misconduct evidence.
- A Vite dev `npm run build` is not a Mongo concurrency test; separate verification layers.

## 8. Sprint Git and evidence plan

Suggested atomic scopes, in chronological order when possible:

```text
chore(lab05-ex1.1): inherit verified dashboard baseline
feat(lab05-ex1.1): implement intersection-observed reel playback
feat(lab05-ex1.1): implement vertical scroll-snap reels interface
fix(lab05-ex1.1): include missing playable demo video assets
docs(lab05-ex1.1): document reels verification and AI failure audit
feat(lab05-ex1.2): create Mongoose evidence reel schema and API contract
feat(lab05-ex1.2): implement atomic endorsement endpoint and error handling
test(lab05-ex1.2): verify concurrent endorsement increments
feat(lab05-ex1.2): connect ReelCard to numeric endorsement API
docs(lab05-ex1.2): finalize sprint verification and AI audit
```

Minimum sprint acceptance is architectural integration and tests, not any particular invented SHA or a single one-shot commit. Commit no `.env`, `dist`, `node_modules` or videos whose sharing rights are unclear.

Save real captures using `sprint2-reels-mobile-375.png`, `sprint2-reels-pause-states.png`, `sprint2-endpoint-patch-200.png`, `sprint2-db-count-before-after.png`, `sprint2-concurrency-results.png`, `sprint2-git-log.png`. Keep screen recordings of fast scroll if possible.

## 9. Sprint 2 Definition of Done and handoff

- [ ] Frontend Reels lifecycle fully verified under rapid scroll and tab switch.
- [ ] Native controls, reduced motion, keyboard/mobile checks passed.
- [ ] Real FPS/CLS claims only if measured; otherwise label targets.
- [ ] Express 5 + Mongoose 8 numeric schema and atomic PATCH complete.
- [ ] API failures 400/404/5xx produce controlled responses.
- [ ] Concurrent PATCH test reconciled with database result.
- [ ] Frontend Endorse action wired to API and displays **returned** count.
- [ ] No secrets committed, demo content has license clearance.
- [ ] All Exercise docs and audit updated with real evidence, not fabricated results.
- [ ] Scoped Git commits validated.

**Handoff:** Sprint 3 builds messaging, change streams, Firebase auth and WebMCP. Do not claim that Sprint 2's PATCH endpoint already provides cross-room broadcast or idempotent submissions.

## 10. References

- *Lab 5 Web.pdf* pp. 10–12, 23–24; governance pp. 3, 18; Homework 1 advanced idempotency p. 19 (out of exercise scope).
- [`Lab05_Exercise_1_1/TASK_DECOMPOSITION.md`](Lab05_Exercise_1_1/TASK_DECOMPOSITION.md)
- [`Lab05_Exercise_1_1/AI_FAILURE_AUDIT.md`](Lab05_Exercise_1_1/AI_FAILURE_AUDIT.md)
- [`project-rules.md`](project-rules.md)
- MongoDB atomic updates: https://www.mongodb.com/docs/manual/core/write-operations-atomicity/
- Mongoose findOneAndUpdate: https://mongoosejs.com/docs/tutorials/findoneandupdate
