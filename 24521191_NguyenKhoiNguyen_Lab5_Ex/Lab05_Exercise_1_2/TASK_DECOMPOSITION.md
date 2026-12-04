# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 1.2

## 1. Strict Four-Stage Loop

```mermaid
flowchart LR
    C["1 CONTRACT: Schema, GET/PATCH endpoints, atomic +1"] --> F["2 FAIL TEST: GET, 400, 404, 30 concurrent PATCH"]
    F --> I["3 IMPLEMENT: Mongoose model, Express routes, frontend"]
    I --> R["4 REFACTOR: errors, CSS, teardown, verification"]
```

The workflow is followed for each milestone, not simply documented retrospectively. A red-first test may fail because no module exists; record it only if it actually happened.

## 2. Inheritance

| Source | Decision | Target |
|---|---|---|
| Lab05 Ex0.1 | REUSE | Pure reducer and split contexts |
| Lab05 Ex0.2 | REUSE | EvidenceGrid & derived pagination |
| Lab05 Ex1.1 | REUSE/EXTEND | ReelCard, ReelsFeed, video assets, observer |
| Lab05 Ex1.2 | NEW | MongoDB, API, atomic counters & concurrent test |

## 3. Milestones

### M0 — Setup & baseline
| Task ID | Task | Output | Acceptance | Status |
|---|---|---|---|:---:|
| EX1.2-M0.1 | Create sibling project, copy Ex1.1 without generated artifacts | Vite app | Existing reels work before backend integration | [ ] |
| EX1.2-M0.2 | Create `server/`, local MongoDB and `.env.example` | Backend baseline | DB reachable, secrets ignored | [ ] |
| EX1.2-M0.3 | Define API contract and numeric schema | Contract | Stable `_id`, field types, 200/400/404 semantics | [ ] |

### M1 — Express & Mongoose model
| Task ID | Task | Output | Acceptance | Status |
|---|---|---|---|:---:|
| EX1.2-M1.1 | Implement EvidenceReel numeric endorsements | `server/src/models/EvidenceReel.js` | Number, default 0, min 0 | [ ] |
| EX1.2-M1.2 | Implement health, list, error middleware | `app.js`, GET route | No callback-based Mongoose patterns | [ ] |
| EX1.2-M1.3 | Implement PATCH with atomic `$inc` | `routes/reels.js` | No read-modify-write race | [ ] |
| EX1.2-M1.4 | Seed 3 demo reels idempotently | `seed.js` | Repeated seed does not reset counters | [ ] |

### M2 — Red/Green API integration testing
| Task ID | Task | Output | Acceptance | Status |
|---|---|---|---|:---:|
| EX1.2-M2.1 | Write fail-first integration tests | `server/test/reels.test.mjs` | Record first run if actually executed | [ ] |
| EX1.2-M2.2 | Test malformed and unknown IDs | Tests | HTTP 400 and HTTP 404 | [ ] |
| EX1.2-M2.3 | Fire 30 simultaneous PATCH requests | Concurrency test | Counter delta exactly +30 | [ ] |
| EX1.2-M2.4 | Run tests against dedicated test DB | TEST_MONGODB_URI | Never delete production/demo DB | [ ] |

### M3 — React integration
| Task ID | Task | Output | Acceptance | Status |
|---|---|---|---|:---:|
| EX1.2-M3.1 | Configure Vite `/api` proxy | vite.config.js | Frontend GET reaches backend | [ ] |
| EX1.2-M3.2 | Load MongoDB reels by GET with AbortController | ReelsFeed.jsx | Stable ObjectId keys & cleanup | [ ] |
| EX1.2-M3.3 | Add accessible Endorse control | EndorseButton.jsx | PATCH increments and updates UI | [ ] |
| EX1.2-M3.4 | Preserve Reels observer & pause | ReelCard.jsx | Offscreen video paused | [ ] |

### M4 — Sprint 2 evidence & delivery
| Task ID | Task | Output | Acceptance | Status |
|---|---|---|---|:---:|
| EX1.2-M4.1 | Validate frontend lint/build and legacy routes | terminal/browser | PASS | [ ] |
| EX1.2-M4.2 | Capture 30 PATCH stress output | Evidence | Exact delta, no lost updates | [ ] |
| EX1.2-M4.3 | Check Git status/atomic commits | Git history | No secrets, dist or node_modules | [ ] |
| EX1.2-M4.4 | Update README, architecture & audit | Markdown | Only verified results marked PASS | [ ] |

## 4. Definition of Done
Backend GET/PATCH work with real MongoDB, 30 concurrent increments produce exactly +30, React Endorse button reflects server response, previous Reels and Evidence UI remain functional, local automated checks pass, and documentation matches observed evidence.
