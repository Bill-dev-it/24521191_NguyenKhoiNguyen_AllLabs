# LAB03 — HOMEWORK 3 | TASK DECOMPOSITION & VERIFICATION

**Student:** Nguyễn Khôi Nguyên · **Student ID:** 24521191  
**Assignment:** KRAFTON x PUBG Vietnam Championship & Airdrop Arena  
**Stack target:** React 19, TypeScript, Vite, CSS Modules, Vitest/Testing Library  
**Architecture:** deadline-based anti-drift timer · optimistic claims · simulated authoritative inventory · derived leaderboard  
**Source inheritance:** Lab02 Homework 3 (primary), Lab03 Exercise 3 (secondary); Lab02 only is the legacy inheritance baseline  
**Engineering standard:** reuse project rules from the Lab03 homework parent if present; do not duplicate conflicting rules  
**Checklist convention:** `[x]` requires observed evidence; all implementation/testing items begin pending.  
**Initial status:** PLANNED — source analysis documented; implementation, tests and Git commits not verified.

---

## 1. Assignment Contract and Scope

### 1.1 Required deliverables

| ID | Contract | Acceptance test | Stage |
|---|---|---|---|
| R01 | React 19 PVS Championship & Airdrop Arena app | Mounts in browser; React 19 verified | 1 |
| R02 | Target-epoch zero-drift airdrop countdown | Remaining = max(0, targetEpochMs - Date.now()), with offset support | 2 |
| R03 | Visibility-change clock resynchronization | Hide tab, advance virtual clock, show tab; time correct immediately | 2 |
| R04 | 10 ticks/minute or more without cumulative drift | Simulated background throttling does not change deadline | 2 |
| R05 | Optimistic claim for PVS Finals VIP Ticket (VND) | Immediate UI stock change; authoritative confirm or rollback | 3 |
| R06 | Optimistic claim for G-Coin Crates | Immediate UI change and conflict handling | 3 |
| R07 | Simulated 409 Conflict response | Inventory rollback and accessible error feedback | 3 |
| R08 | In-flight claim lock/deduplication | Repeated click cannot reserve same action twice | 3 |
| R09 | Claim cleanup/stale-result protection | Unmount or navigation cannot update stale UI | 3 |
| R10 | PVS VN leaderboard | The Expendables, Cerberus Esports, Roy Esports, AGG | 4 |
| R11 | WWCD, placement points and kill points | Correct numeric ranking, stable tie behavior | 4 |
| R12 | Sort/filter standings | Immutable `.toSorted()` and render-derived filtered data | 4 |
| R13 | Functional/interaction accessibility | Labels, live status, alerts, keyboard; WCAG 2.2 AA target | 5 |
| R14 | Responsive 375px and 320px | No document horizontal overflow; usable controls | 5 |
| R15 | AI_FAILURE_AUDIT.md ≥3 reproducible AI bugs | Before, test proof, fix, after, commit ref | 6 |
| R16 | Git commit history | At least 6–8 meaningful atomic commits | 1–7 |
| R17 | Lighthouse / QA evidence | Actual measurements only; no invented scores | 5–7 |

### 1.2 Domain contract and explicit assumptions

- **Airdrop phases:** `WARMUP`, `AIRDROP_LIVE`, `LOOTED_OUT`, `EXPIRED` — model as a finite state machine. The exact transition policy for `LOOTED_OUT` must be documented.
- **PVS Finals VIP Pass:** item labeled **PVS Finals VIP Pass + 5,000 G-Coin** in the example slide. Prices must be shown with `Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })`; actual selling prices are demo values unless instructor-specified elsewhere.
- **G-Coin Crates:** distinct claimable inventory and stock, not the same SKU as VIP Pass.
- **Team codes:** `te`, `ces`, `re`, `agg`. Team values (WWCD/placement/kills) need an explicitly labeled *synthetic demo fixture* unless provided by an authoritative assignment dataset. Do not fabricate real match standings.
- **Conflict simulation:** `409 Conflict` is a *simulated authoritative service response* in a client-side demonstration; no cross-browser/server stock consistency is claimed.
- **Bonus 'Hẹn Hò Nhưng Không Yêu' state machine:** separate elective task shown in the slides, **not part of mandatory HW3**; do not include in initial required commit scope without explicit decision.

### 1.3 Atomic Git plan (8 base commits)

| Commit | Scope | Suggested conventional message | Status |
|---|---|---|---|
| 1 | Scaffold, rules inheritance, WBS, project baseline | `chore(hw3): initialize PVS arena and task decomposition` | PENDING |
| 2 | Domain contracts, demo fixtures, validation | `feat(hw3): model PVS airdrop inventory and standings` | PENDING |
| 3 | `usePubgAirdropTimer`, visibility sync, fake-clock tests | `feat(hw3): implement deadline-based anti-drift airdrop timer` | PENDING |
| 4 | Optimistic claim engine, lock, rollback and conflict tests | `feat(hw3): add optimistic claims with conflict rollback` | PENDING |
| 5 | Leaderboard derived sort/filter and tests | `feat(hw3): build PVS standings and kill-point filters` | PENDING |
| 6 | Accessible React UI + responsive components | `feat(hw3): integrate accessible championship arena UI` | PENDING |
| 7 | End-to-end regression, performance, security and a11y | `test(hw3): verify countdown claims and arena accessibility` | PENDING |
| 8 | Audit ≥3 real AI bugs, README and evidence reconciliation | `docs(hw3): finalize AI failure audit and verified evidence` | PENDING |

**Commit rule:** additional bug-fix commits are allowed only for actually observed defects. Update WBS with implementation evidence before each corresponding commit. Stage explicit file paths only. Do not commit `node_modules`, `dist`, secrets, or unrelated homework files.

---

## 2. Verified Lab02 → Lab03 Inheritance Analysis

### 2.1 Source provenance

Source inspected in GitHub: `24521191_NguyenKhoiNguyen_Lab2_Hw/Lab02_Homework_3/src/`.

| Verified Lab02 HW3 source | Observed behavior | Lab03 HW3 migration |
|---|---|---|
| `anti-drift-timer.ts` | `createAntiDriftTimer(durationMs, onTick, dependencies)` computes deadline = now() + duration; `requestAnimationFrame`; `Math.max(0, deadline - now())`; cancellable | Reuse deadline math; redesign React hook to accept absolute `targetEpochMs` and optional `serverOffsetMs`; `visibilitychange` sync |
| `anti-drift-timer.test.ts` | Dedicated tests exist for timer behavior | Adapt deterministic fake clock/RAF tests for deadline and background throttling |
| `inventory-engine.ts` | `InventoryEngine.reserve()` validates stock; `cancel()`, `expireReservations()`, `commitReservation()` mutate one authoritative in-memory model; checks `available + reserved + sold = initial` | Reuse stock invariants and FSM concepts; create optimistic UI projection with rollback on simulated 409 |
| `inventory-types.ts` | Reservation status `reserved/committed/expired/cancelled`, typed results | Create `PubgCareDrop`, claim states, and discriminated service results |
| `checkout-engine.ts` | Checkout through an inventory-backed transaction workflow | Claim service analogous to reserve+confirm; no real payment integration |
| `App.tsx` | React state/effects, campaign countdown, inventory and checkout UI | Split into reusable hooks/services/components for arena domain |
| `inventory-engine.test.ts`, `flash-sale-stress.test.ts` | Inventory/stress test suites exist | Add duplicate clicks, conflict rollback, stale response and invariant tests |

**Important distinction:** Lab02 does *not* provide an already implemented PVS-specific `usePubgAirdropTimer`, 409-based optimistic React rollback, or leaderboard fixture. These are new Lab03 engineering tasks. Lab03 Exercise 3 gives an additional example of `AbortController`/cleanup, but does not replace the primary Lab02 HW3 inheritance.

### 2.2 Inheritance verification tasks

- [x] 2.2.1 Locate `anti-drift-timer.ts` and identify deadline mathematics and cancellation.
- [x] 2.2.2 Locate `inventory-engine.ts` and its reservation/expiry/commit invariants.
- [x] 2.2.3 Locate `inventory-types.ts` and typed result model.
- [x] 2.2.4 Locate `App.tsx` and understand the React integration boundary.
- [x] 2.2.5 Identify test files and distinguish their existence from actually running them.
- [x] 2.2.6 Distinguish verified inherited principles from new HW3 features.
- [ ] 2.2.7 Inspect all Lab02 HW3 behavioral test assertions in detail and record fixture adaptations.
- [ ] 2.2.8 Verify current local implementation against the inheritance matrix after development.

---

## 3. Stage 1 — Scaffold and Baseline (Commit 1)

### 3.1 Checkpoint 1A — Workspace

- [ ] 3.1.1 Verify correct repo, remote, branch and existing `Lab03_Homework_1` / `Lab03_Homework_2` folders.
- [ ] 3.1.2 Scaffold `Lab03_Homework_3` with Vite React + TypeScript (unless existing project is already scaffolded).
- [ ] 3.1.3 Install dependencies; inspect package scripts.
- [ ] 3.1.4 Verify React 19 and React DOM 19 using `npm ls`.
- [ ] 3.1.5 Reuse parent project rules, or document which verified existing rules apply; avoid duplicate divergent copies.
- [ ] 3.1.6 Copy this WBS to `Lab03_Homework_3/TASK_DECOMPOSITION.md`.
- [ ] 3.1.7 Verify `.gitignore` excludes `node_modules`, `dist` and local secrets.
- [ ] 3.1.8 Run `npm run lint` and `npm run build`; capture PASS output.

### 3.2 Checkpoint 1B — Baseline Git

- [ ] 3.2.1 Inspect `git status --short` and untracked files.
- [ ] 3.2.2 Stage only explicit Stage 1 file paths.
- [ ] 3.2.3 Run `git diff --cached --check` and inspect `git diff --cached --stat`.
- [ ] 3.2.4 Create Commit 1 with suggested exact message.
- [ ] 3.2.5 Verify commit scope and hash; record in progress snapshot.

---

## 4. Stage 2 — Domain Model & Fixtures (Commit 2)

### 4.1 Checkpoint 2A — Types and FSM

- [ ] 4.1.1 Define `PubgCareDrop` (use the instructor's field spelling) with `id`, `title`, `priceVnd`, `remainingStock`, `dropEpochMs`.
- [ ] 4.1.2 Define `PubgVnSquadStanding` with `squadId`, `squadName`, `recordedWWCDCount`, `placementPoints`, `killPts`.
- [ ] 4.1.3 Define airdrop phases: `WARMUP/AIRDROP_LIVE/LOOTED_OUT/EXPIRED`.
- [ ] 4.1.4 Define claim state: `IDLE/PENDING/CONFIRMED/ROLLED_BACK/ERROR` or an equivalent explicit FSM.
- [ ] 4.1.5 Add domain validation for integer stock, non-negative VND and unique IDs.
- [ ] 4.1.6 Model stock invariants (available and confirmed counts) and distinguish server snapshot vs optimistic projection.

### 4.2 Checkpoint 2B — Fixtures

- [ ] 4.2.1 Add VIP Pass + 5,000 G-Coin product fixture (demo VND price and stock, clearly labeled).
- [ ] 4.2.2 Add a distinct G-Coin Crate fixture with its own stock.
- [ ] 4.2.3 Add four standings for `te/ces/re/agg`; label synthetic numerical stats.
- [ ] 4.2.4 Validate all records, IDs and scores with dedicated tests.
- [ ] 4.2.5 Implement proper Vietnamese currency formatting with `Intl.NumberFormat`.
- [ ] 4.2.6 Build/lint, update WBS, stage explicitly, Commit 2.

---

## 5. Stage 3 — Zero-Drift Countdown Hook (Commit 3)

### 5.1 Checkpoint 3A — Pure timer math

- [ ] 5.1.1 Implement `getRemainingMs(targetEpochMs, nowMs, serverOffsetMs)` with clamp at zero.
- [ ] 5.1.2 Use wall-clock epoch math: `Math.max(0, targetEpochMs - (Date.now() + serverOffsetMs))`.
- [ ] 5.1.3 Define explicit offset convention; test ahead/behind simulated server.
- [ ] 5.1.4 Format countdown consistently (days/hours/minutes/seconds if required); no accumulated `s -= 1`.
- [ ] 5.1.5 Test exact expiry, zero/negative remaining, offset and background time jumps.

### 5.2 Checkpoint 3B — React hook lifecycle

- [ ] 5.2.1 Implement `usePubgAirdropTimer(targetEpochMs, serverOffsetMs = 0)`.
- [ ] 5.2.2 Initialize with lazy `useState(() => getRemainingMs(...))`.
- [ ] 5.2.3 Use lifecycle `useEffect` to subscribe to an interval/RAF appropriately.
- [ ] 5.2.4 Handle `document.visibilitychange` and recalculate immediately when foregrounded.
- [ ] 5.2.5 Stop scheduling when expired; cleanup interval/RAF/event listeners on unmount.
- [ ] 5.2.6 Ensure React StrictMode setup/cleanup remains correct.
- [ ] 5.2.7 Expose `remainingMs` and derived `isLive` / phase as needed without redundant state.

### 5.3 Checkpoint 3C — Tests / evidence

- [ ] 5.3.1 Use fake timers/injected `now` to simulate 15 seconds in a throttled background tab.
- [ ] 5.3.2 Prove countdown jumps to correct remaining time without accumulated lag.
- [ ] 5.3.3 Confirm `visibilitychange` resync and event listener cleanup.
- [ ] 5.3.4 Verify accurate 0 on expiry and no negative number.
- [ ] 5.3.5 Capture DevTools demo (background → foreground), tests, lint/build.
- [ ] 5.3.6 Update WBS, explicitly stage hook/tests and create Commit 3.

---

## 6. Stage 4 — Optimistic Inventory Claims (Commit 4)

### 6.1 Checkpoint 4A — Simulated authoritative service

- [ ] 6.1.1 Implement isolated `claimService` with per-item authoritative stock and deterministic test seams.
- [ ] 6.1.2 Response contract distinguishes success vs simulated conflict `status: 409`.
- [ ] 6.1.3 Validate item ID, availability, request token and quantity.
- [ ] 6.1.4 Simulate network latency without inventing real HTTP/server guarantees.
- [ ] 6.1.5 Use injectable conflict mode for deterministic rollback tests.
- [ ] 6.1.6 Protect against duplicate confirmation and stock going below zero.

### 6.2 Checkpoint 4B — Optimistic UX

- [ ] 6.2.1 On click, establish per-item in-flight lock synchronously (ref or equivalent).
- [ ] 6.2.2 Optimistically decrement displayed available stock once.
- [ ] 6.2.3 Disable claim button while pending.
- [ ] 6.2.4 On confirmation, reconcile UI with authoritative stock snapshot.
- [ ] 6.2.5 On 409, restore correct authoritative stock, clear pending lock and announce rollback.
- [ ] 6.2.6 On other error, recover without stale stock, show accessible feedback.
- [ ] 6.2.7 Abort pending simulated operations / guard stale responses on unmount.
- [ ] 6.2.8 Handle two rapid claims and cross-item claims without double decrement.
- [ ] 6.2.9 Transition `LOOTED_OUT` when stock is exhausted, respecting phase policy.

### 6.3 Checkpoint 4C — Invariant tests

- [ ] 6.3.1 Confirm immediate optimistic decrement before promise settlement.
- [ ] 6.3.2 Verify 409 rollback restores stock and button state.
- [ ] 6.3.3 Verify successful confirm keeps stock deducted once.
- [ ] 6.3.4 Verify repeated clicks do not consume double stock.
- [ ] 6.3.5 Verify concurrent requests cannot produce negative stock.
- [ ] 6.3.6 Verify stale success after cancellation/unmount is ignored.
- [ ] 6.3.7 Test same-item and different-item contention.
- [ ] 6.3.8 Record stress-test results and note simulator limitations.
- [ ] 6.3.9 Lint/build, WBS update, stage explicit files, Commit 4.

---

## 7. Stage 5 — PVS Leaderboard (Commit 5)

### 7.1 Checkpoint 5A — Scoring policy

- [ ] 7.1.1 Define display policy for `recordedWWCDCount`, `placementPoints`, `killPts` and total points.
- [ ] 7.1.2 Do not silently invent placement-point conversion: if points are provided directly in demo fixture, use them as given.
- [ ] 7.1.3 Calculate total points as `placementPoints + killPts` unless instructor specifies another formula.
- [ ] 7.1.4 Keep `recordedWWCDCount` as its own statistic (not add to total unless specified).
- [ ] 7.1.5 Declare deterministic tie-breakers, e.g., total ↓, WWCD ↓, kills ↓, ID ↑.

### 7.2 Checkpoint 5B — Derived filters / sort

- [ ] 7.2.1 Filter by squad name (case-insensitive) and/or min kills.
- [ ] 7.2.2 Sort via `.toSorted()`; do not mutate source fixtures.
- [ ] 7.2.3 Compute visible standings synchronously during render (no redundant derived state/effect).
- [ ] 7.2.4 Render accessible table/semantic list with headers and stable squad IDs.
- [ ] 7.2.5 Display correct WWCD, placement points, kill points and totals.
- [ ] 7.2.6 Add explicit empty-results state and `role=status` count.
- [ ] 7.2.7 Test defaults, ranking, ties, case variants and zero matches.
- [ ] 7.2.8 Use React Profiler to inspect updates; do not claim render count without screenshot.
- [ ] 7.2.9 Lint/build, update WBS, stage exact files, Commit 5.

---

## 8. Stage 6 — Accessible Arena UI (Commit 6)

### 8.1 Checkpoint 6A — Pages / components

- [ ] 8.1.1 Design one coherent Arena dashboard with heading hierarchy and PVS/KRAFTON visual theme.
- [ ] 8.1.2 Implement `AirdropCountdown` with visual phase and reserved space (avoid layout jump).
- [ ] 8.1.3 Implement `ClaimCard` for VIP Pass and G-Coin Crates; show VND and stock.
- [ ] 8.1.4 Implement `ClaimStatus` with accessible success/error messaging.
- [ ] 8.1.5 Implement `PvsLeaderboard` with filter/sort controls.
- [ ] 8.1.6 Separate hooks, domain service, data and CSS Modules; do not build one giant component.

### 8.2 Checkpoint 6B — Accessibility and responsive

- [ ] 8.2.1 Labels via `useId` and `htmlFor`, semantic native controls.
- [ ] 8.2.2 `aria-live=polite` for routine status, `role=alert` for actionable failures.
- [ ] 8.2.3 Keyboard-only navigation: Tab, Enter, Space, focus-visible.
- [ ] 8.2.4 Numeric fields, if added, use proper numbers and input bounds.
- [ ] 8.2.5 Contrast, text scaling, reduced-motion support, no auto-moving focus unexpectedly.
- [ ] 8.2.6 Test 320, 375, 768, 1024, 1440px and document scrollWidth/clientWidth.
- [ ] 8.2.7 Avoid document-wide horizontal overflow; permit deliberate local table scrolling with accessible label.
- [ ] 8.2.8 Test NVDA or equivalent where available; separate tested evidence from implementation claim.
- [ ] 8.2.9 Lint/build, WBS update, Commit 6.

---

## 9. Stage 7 — Verification & Engineering Quality Gate (Commit 7)

### 9.1 Functional integration

- [ ] 9.1.1 End-to-end `WARMUP → AIRDROP_LIVE → LOOTED_OUT/EXPIRED` scenario.
- [ ] 9.1.2 Clock throttling / visibility background return test.
- [ ] 9.1.3 Claim VIP Pass success and conflict rejection.
- [ ] 9.1.4 Claim G-Coin Crate success and conflict rejection.
- [ ] 9.1.5 Rapid duplicate click / stale async completion / unmount test.
- [ ] 9.1.6 Standings search/filter/sort/tie tests.
- [ ] 9.1.7 Source inspection: no blocking `window.alert`, unsafe HTML insertion or effects for derived sort/filter.

### 9.2 Automated tests & tooling

- [ ] 9.2.1 Add Vitest + Testing Library and test scripts.
- [ ] 9.2.2 Deterministic timer hook tests, including visibilitychange and cleanup.
- [ ] 9.2.3 Domain invariants and simulated 409 tests.
- [ ] 9.2.4 React interactions and accessibility labels/status tests.
- [ ] 9.2.5 Check warnings/unhandled Promise rejection and React key issues.
- [ ] 9.2.6 Run `npm run lint`, `npm run test`, `npm run build`; record exact outputs.
- [ ] 9.2.7 Run Lighthouse in controlled profile; record actual scores if required, not assumed 100.
- [ ] 9.2.8 Accessibility inspection against WCAG 2.2 AA target; record known gaps.
- [ ] 9.2.9 Update evidence register and make Commit 7.

---

## 10. Stage 8 — AI Failure Audit & Submission (Commit 8)

### 10.1 Minimum three genuine AI failure reports

- [ ] 10.1.1 Create `AI_FAILURE_AUDIT.md` with minimum 3 **observed** AI-generated bugs.
- [ ] 10.1.2 For each bug record original prompt/context, faulty code, observable symptom, reproduction and DevTools/test proof.
- [ ] 10.1.3 Explain root cause and resulting engineering risk.
- [ ] 10.1.4 Provide smallest safe code fix and verify regression test passes.
- [ ] 10.1.5 Record actual bug-fix commit SHA; do not invent hashes or fabricate failures.
- [ ] 10.1.6 Seek actual issues in countdown stale closure, duplicated claims, optimistic 409 rollback, listener cleanup, comparator instability, etc. These are **candidate risks**, not verified bugs.

### 10.2 Final submission

- [ ] 10.2.1 Create README with setup, folder boundaries, demo simulation disclosure and testing steps.
- [ ] 10.2.2 Reconcile WBS checkbox states with genuine evidence and Git history.
- [ ] 10.2.3 Ensure project rules, docs and tested behavior agree.
- [ ] 10.2.4 Create `evidence/` references if required; screenshots should have descriptive names.
- [ ] 10.2.5 Review only the HW3-scoped staged files, `git diff --cached --check`, stats.
- [ ] 10.2.6 Create Commit 8 (and genuine separate fix commits if needed).
- [ ] 10.2.7 Verify >= 6–8 meaningful HW3 commits, remote branch and push.
- [ ] 10.2.8 Produce concise 3-minute live-defense notes on Lab02 → Lab03 differences.

---

## 11. Evidence Register

| Evidence ID | Checkpoint | Expected evidence | Status |
|---|---|---|---|
| EV-01 | Setup | React versions, lint/build terminal | PENDING |
| EV-02 | Inheritance | Source matrix matching Lab02 HW3 | SOURCE REVIEWED; LOCAL MIGRATION PENDING |
| EV-03 | Domain | Typed fixtures, Airdrop FSM and assertion tests | PENDING |
| EV-04 | Countdown | Background jump + visibilitychange sync screenshot/test | PENDING |
| EV-05 | Claim success | Optimistic stock then confirmed snapshot | PENDING |
| EV-06 | Conflict | Simulated 409 then rollback to authoritative stock | PENDING |
| EV-07 | Race guard | Rapid double-click and stale response tests | PENDING |
| EV-08 | Leaderboard | Four squads, WWCD/placement/kills and sorting | PENDING |
| EV-09 | Accessibility | Labels, focus, alerts, reduced motion | PENDING |
| EV-10 | Responsive | 320/375/768/1024/1440, overflow inspection | PENDING |
| EV-11 | Automated | Vitest output with test names and totals | PENDING |
| EV-12 | Audit | ≥3 real AI bugs with before/after proof | PENDING |
| EV-13 | Git | Scoped commit history and push | PENDING |

**Evidence integrity:** Source existence ≠ passing runtime test. A fake-clock simulation ≠ real background browser observation. A local in-memory stock engine ≠ production concurrency guarantee. Maintain this distinction throughout.

---

## 12. Bug Log

| ID | Stage | Observed symptom | Root cause | Fix | Verified by | Commit |
|---|---|---|---|---|---|---|
| — | — | None observed yet | — | — | — | — |

---

## 13. Final Definition of Done

- [ ] 13.1 PVS Arena renders and uses React 19.
- [ ] 13.2 Four airdrop phases are consistent with countdown and inventory.
- [ ] 13.3 Absolute-epoch timer stays correct through background throttling.
- [ ] 13.4 Two claimable item types with VND, stock and optimistic updates.
- [ ] 13.5 Simulated 409 conflict rolls back without oversell/double claim.
- [ ] 13.6 CES, TE, RE, AGG leaderboard and scoring/filtering/sorting.
- [ ] 13.7 Responsive and accessible behavior tested at required sizes.
- [ ] 13.8 All automated tests, lint and production build PASS.
- [ ] 13.9 AI_FAILURE_AUDIT has at least three reproducible real AI defects and fixes.
- [ ] 13.10 At least 6–8 meaningful atomic commits are verified and pushed.

**Next action:** Stage 1A — scaffold `Lab03_Homework_3` next to HW1/HW2, copy this file to `TASK_DECOMPOSITION.md`, validate React 19/lint/build, then prepare Commit 1 with explicit paths.
