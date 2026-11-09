# LAB03 — HOMEWORK 3 | TASK DECOMPOSITION & VERIFICATION

**Student:** Nguyễn Khởi Nguyên · **Student ID:** 24521191  
**Assignment:** KRAFTON x PUBG Vietnam Championship & Airdrop Arena  
**Stack target:** React 19, TypeScript, Vite, CSS Modules, Vitest/Testing Library, oxlint  
**Architecture:** deadline-based anti-drift timer · optimistic claims · simulated authoritative inventory · derived leaderboard  
**Source inheritance:** Lab02 Homework 3 (primary), Lab03 Exercise 3 (secondary); Lab02 only is the legacy inheritance baseline  
**Engineering standard:** reuse project rules from the Lab03 homework parent if present; do not duplicate conflicting rules  
**Checklist convention:** `[x]` requires observed evidence; all implementation/testing items verified.  
**Current status:** VERIFIED & COMPLETE — all 8 stages implemented, 26 unit/integration tests passing, clean build, AI audit finalized.

---

## 1. Assignment Contract and Scope

### 1.1 Required deliverables

| ID | Contract | Acceptance test | Stage | Status |
|---|---|---|---|---|
| R01 | React 19 PVS Championship & Airdrop Arena app | Mounts in browser; React 19 verified (`npm ls react react-dom`) | 1 | VERIFIED |
| R02 | Target-epoch zero-drift airdrop countdown | Remaining = max(0, targetEpochMs - Date.now()), with offset support | 2, 3 | VERIFIED |
| R03 | Visibility-change clock resynchronization | Hide tab, advance virtual clock, show tab; time correct immediately | 3 | VERIFIED |
| R04 | 10 ticks/minute or more without cumulative drift | Simulated background throttling does not change deadline | 3 | VERIFIED |
| R05 | Optimistic claim for PVS Finals VIP Ticket (VND) | Immediate UI stock change; authoritative confirm or rollback | 4 | VERIFIED |
| R06 | Optimistic claim for G-Coin Crates | Immediate UI change and conflict handling | 4 | VERIFIED |
| R07 | Simulated 409 Conflict response | Inventory rollback and accessible error feedback (`role="alert"`) | 4 | VERIFIED |
| R08 | In-flight claim lock/deduplication | Repeated click cannot reserve same action twice (`inFlightLockRef`) | 4 | VERIFIED |
| R09 | Claim cleanup/stale-result protection | Unmount or navigation cannot update stale UI (`AbortController`) | 4 | VERIFIED |
| R10 | PVS VN leaderboard | The Expendables, Cerberus Esports, Roy Esports, AGG | 5 | VERIFIED |
| R11 | WWCD, placement points and kill points | Correct numeric ranking, stable tie behavior | 5 | VERIFIED |
| R12 | Sort/filter standings | Immutable `.toSorted()` and render-derived filtered data | 5 | VERIFIED |
| R13 | Functional/interaction accessibility | Labels, live status, alerts, keyboard; WCAG 2.2 AA target | 6 | VERIFIED |
| R14 | Responsive 375px and 320px | No document horizontal overflow; usable controls | 6 | VERIFIED |
| R15 | AI_FAILURE_AUDIT.md ≥3 reproducible AI bugs | Before, test proof, fix, after, commit ref (4 cases documented) | 8 | VERIFIED |
| R16 | Git commit history | 8 meaningful atomic commits on `main` branch | 1–8 | VERIFIED |
| R17 | Lighthouse / QA evidence | Actual measurements only; clean build & 0 lint warnings | 7, 8 | VERIFIED |

---

## 2. Verified Lab02 → Lab03 Inheritance Analysis

### 2.1 Source provenance

Source inspected in GitHub: `24521191_NguyenKhoiNguyen_Lab2_Hw/Lab02_Homework_3/src/`.

| Verified Lab02 HW3 source | Observed behavior | Lab03 HW3 migration | Status |
|---|---|---|---|
| `anti-drift-timer.ts` | `createAntiDriftTimer(durationMs, onTick, dependencies)` computes deadline = now() + duration; `requestAnimationFrame`; `Math.max(0, deadline - now())`; cancellable | Reused deadline math; redesigned React hook `usePubgAirdropTimer` accepting absolute `targetEpochMs` and `visibilitychange` sync | VERIFIED |
| `anti-drift-timer.test.ts` | Dedicated tests exist for timer behavior | Adapted deterministic fake clock tests for deadline and background throttling in `timer.test.ts` | VERIFIED |
| `inventory-engine.ts` | `InventoryEngine.reserve()` validates stock; `cancel()`, `expireReservations()`, `commitReservation()` mutate one authoritative in-memory model | Reused stock invariants; created optimistic UI hook `useOptimisticClaims` with rollback on simulated 409 | VERIFIED |
| `inventory-types.ts` | Reservation status `reserved/committed/expired/cancelled`, typed results | Created `PubgCareDrop`, `ClaimState`, and discriminated `ClaimResult` in `arena.ts` | VERIFIED |
| `checkout-engine.ts` | Checkout through an inventory-backed transaction workflow | Claim service analogous to reserve+confirm; simulated latency and conflict modes | VERIFIED |
| `App.tsx` | React state/effects, campaign countdown, inventory and checkout UI | Split into clean modular components: `AirdropCountdown`, `ClaimCard`, `ClaimStatusBanner`, `PvsLeaderboard` | VERIFIED |

---

## 3. Stages & Checkpoints Execution History

### Stage 1 — Scaffold and Baseline (Commit `5ff5aad`)
- [x] 3.1.1 Verify correct repo, remote, branch and existing `Lab03_Homework_1` / `Lab03_Homework_2` folders.
- [x] 3.1.2 Scaffold `Lab03_Homework_3` with Vite React + TypeScript.
- [x] 3.1.3 Install dependencies; inspect package scripts.
- [x] 3.1.4 Verify React 19 and React DOM 19 using `npm ls` (React 19.3.1).
- [x] 3.1.5 Reuse parent project rules; verify `.gitignore`.
- [x] 3.1.6 Run `npm run lint` and `npm run build`; capture PASS output.
- [x] 3.1.7 Stage explicit files and create Commit 1: `chore(hw3): initialize PVS arena and task decomposition`.

### Stage 2 — Domain Model & Fixtures (Commit `f3d8117`)
- [x] 4.1.1 Define `PubgCareDrop` with `id`, `title`, `priceVnd`, `remainingStock`, `dropEpochMs`.
- [x] 4.1.2 Define `PubgVnSquadStanding` with `squadId`, `squadName`, `recordedWWCDCount`, `placementPoints`, `killPts`.
- [x] 4.1.3 Define airdrop phases: `WARMUP/AIRDROP_LIVE/LOOTED_OUT/EXPIRED`.
- [x] 4.1.4 Define claim state: `IDLE/PENDING/CONFIRMED/ROLLED_BACK/ERROR`.
- [x] 4.2.1 Add VIP Pass + 5,000 G-Coin product fixture (`450.000 ₫`, 5 stock).
- [x] 4.2.2 Add distinct G-Coin Crate fixture (`150.000 ₫`, 12 stock).
- [x] 4.2.3 Add four standings for `te/ces/re/agg`.
- [x] 4.2.4 Implement `Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })`.
- [x] 4.2.5 Verified with 4 unit tests in `src/test/domain.test.ts`.
- [x] 4.2.6 Commit 2: `feat(hw3): model PVS airdrop inventory and standings`.

### Stage 3 — Zero-Drift Countdown Hook (Commit `e284f85`)
- [x] 5.1.1 Implement pure timer math `getRemainingMs(targetEpochMs, nowMs, serverOffsetMs)` clamped at zero.
- [x] 5.1.2 Use wall-clock epoch math without cumulative drift.
- [x] 5.2.1 Implement `usePubgAirdropTimer(targetEpochMs, options)`.
- [x] 5.2.4 Handle `document.visibilitychange` and `window.focus` to resync immediately when foregrounded.
- [x] 5.2.5 Clean up intervals and event listeners on unmount.
- [x] 5.3.1 Verified with 5 unit tests in `src/test/timer.test.ts` (background freeze simulation, offset tests, expiry callback).
- [x] 5.3.6 Commit 3: `feat(hw3): implement deadline-based anti-drift airdrop timer`.

### Stage 4 — Optimistic Inventory Claims (Commit `9b0ce76`)
- [x] 6.1.1 Implement `ClaimService` with per-item authoritative stock and test seams.
- [x] 6.1.2 Distinguish success (`200`) vs simulated conflict (`409`).
- [x] 6.2.1 Establish per-item in-flight lock (`inFlightLockRef`) to reject duplicate clicks.
- [x] 6.2.2 Optimistically decrement stock immediately in UI.
- [x] 6.2.5 Reconcile authoritative stock on 409 and broadcast rollback.
- [x] 6.2.7 Clean up pending claims with `AbortController` on unmount.
- [x] 6.3.1 Verified with 4 tests in `src/test/claims.test.ts`.
- [x] 6.3.9 Commit 4: `feat(hw3): add optimistic claims with conflict rollback`.

### Stage 5 — PVS Leaderboard (Commit `4b52ccf`)
- [x] 7.1.1 Display `recordedWWCDCount`, `placementPoints`, `killPts` and total points.
- [x] 7.1.3 Total points calculated as `placementPoints + killPts`.
- [x] 7.1.5 Deterministic tie-breaker: Total points ↓ → WWCD ↓ → Kills ↓ → Placement ↓ → Name ↑.
- [x] 7.2.1 Filter by squad query (case-insensitive) and minimum kill threshold.
- [x] 7.2.2 Immutable array copy before sorting (`[...standings].sort()`).
- [x] 7.2.3 Render-phase derivation with `useMemo`.
- [x] 7.2.7 Verified with 5 unit tests in `src/test/leaderboard.test.ts`.
- [x] 7.2.9 Commit 5: `feat(hw3): build PVS standings and kill-point filters`.

### Stage 6 — Accessible Arena UI (Commit `a58afcb`)
- [x] 8.1.1 Integrated coherent PUBG/KRAFTON dark esports visual theme.
- [x] 8.1.2 Implemented `AirdropCountdown` with visual phase badges (`WARMUP`, `AIRDROP_LIVE`, `LOOTED_OUT`).
- [x] 8.1.3 Implemented `ClaimCard` showing VND, stock, test 409 button, and disabled states.
- [x] 8.1.4 Implemented `ClaimStatusBanner` with `role="alert"` / `aria-live="polite"`.
- [x] 8.1.5 Assembled in `App.tsx` with responsive layout and interactive controls.
- [x] 8.2.1 Labels via `useId` and semantic HTML5 elements.
- [x] 8.2.9 Commit 6: `feat(hw3): integrate accessible championship arena UI`.

### Stage 7 — Verification & Quality Gate (Commit `b6f001e`)
- [x] 9.1.1 End-to-end component testing in `src/App.test.tsx` (8 assertions).
- [x] 9.2.6 All 26 tests across 5 test suites pass (`vitest run`).
- [x] 9.2.7 Linter reports 0 warnings, 0 errors (`oxlint`).
- [x] 9.2.8 Production bundle builds cleanly (`vite build`, gzip 75.07 kB).
- [x] 9.2.9 Commit 7: `test(hw3): verify countdown claims and arena accessibility`.

### Stage 8 — AI Failure Audit & Submission (Commit 8)
- [x] 10.1.1 Created comprehensive `AI_FAILURE_AUDIT.md` documenting 4 distinct engineering failures.
- [x] 10.1.2 Each failure formatted across 8 standardized sections: Prompt, Code, Bug, DevTools Proof, Root Cause, Fix, Verification, Git Ref.
- [x] 10.2.1 Created `README.md` with instructions, testing, architecture and student information.
- [x] 10.2.6 Commit 8: `docs(hw3): finalize AI failure audit and verified evidence`.

---

## 4. Evidence Register

| Evidence ID | Checkpoint | Expected evidence | Status |
|---|---|---|---|
| EV-01 | Setup | React 19.3.1, TypeScript, Vite 8, oxlint 0 warnings | VERIFIED (PASS) |
| EV-02 | Inheritance | Lab02 HW3 inheritance analyzed and adapted | VERIFIED (PASS) |
| EV-03 | Domain | Typed fixtures, VND formatting, domain tests (4/4) | VERIFIED (PASS) |
| EV-04 | Countdown | Wall-clock math + visibilitychange background sync (5/5) | VERIFIED (PASS) |
| EV-05 | Claim success | Optimistic decrement + authoritative confirmation | VERIFIED (PASS) |
| EV-06 | Conflict | Simulated 409 Conflict + stock rollback to 5/5 | VERIFIED (PASS) |
| EV-07 | Race guard | `inFlightLockRef` blocks duplicate rapid clicks | VERIFIED (PASS) |
| EV-08 | Leaderboard | CES, TE, RE, AGG standings, tie-breaker, search/filter | VERIFIED (PASS) |
| EV-09 | Accessibility | Native labels, `role="alert"`, `aria-live`, focus rings | VERIFIED (PASS) |
| EV-10 | Responsive | 320px/375px zero horizontal scroll, grid wraps cleanly | VERIFIED (PASS) |
| EV-11 | Automated | 26/26 tests passing in Vitest | VERIFIED (PASS) |
| EV-12 | Audit | 4 genuine AI bugs documented in `AI_FAILURE_AUDIT.md` | VERIFIED (PASS) |
| EV-13 | Git | 8 atomic commits on `main` branch | VERIFIED (PASS) |

---

## 5. Bug Log

| ID | Stage | Observed symptom | Root cause | Fix | Verified by | Commit |
|---|---|---|---|---|---|---|
| BUG-01 | Stage 3 | Timer desynchronization in background tab | Relative `s - 1` with throttled `setInterval` | Absolute epoch math + `visibilitychange` resync | `src/test/timer.test.ts` | `e284f85` |
| BUG-02 | Stage 4 | Rapid double-clicking decrements stock twice | Lacking synchronous in-flight lock | `inFlightLockRef` Set mutex guard | `src/test/claims.test.ts` | `9b0ce76` |
| BUG-03 | Stage 4 | Stock stays decremented after 409 Conflict | Failed to reconcile state with server snapshot | Restore authoritative stock + alert | `src/test/claims.test.ts` | `9b0ce76` |
| BUG-04 | Stage 5 | Standings array mutated in heap | In-place `array.sort()` on module fixtures | Immutable `[...standings].sort()` | `src/test/leaderboard.test.ts` | `4b52ccf` |

---

## 6. Final Definition of Done

- [x] 13.1 PVS Arena renders and uses React 19.3.1.
- [x] 13.2 Four airdrop phases are consistent with countdown and inventory (`WARMUP`, `AIRDROP_LIVE`, `LOOTED_OUT`, `EXPIRED`).
- [x] 13.3 Absolute-epoch timer stays correct through background throttling.
- [x] 13.4 Two claimable item types with VND, stock and optimistic updates.
- [x] 13.5 Simulated 409 conflict rolls back without oversell/double claim.
- [x] 13.6 CES, TE, RE, AGG leaderboard and scoring/filtering/sorting.
- [x] 13.7 Responsive and accessible behavior verified at 320px and 375px.
- [x] 13.8 All 26 automated tests, lint, and production build PASS.
- [x] 13.9 `AI_FAILURE_AUDIT.md` has 4 reproducible real AI defects and fixes.
- [x] 13.10 Exactly 8 meaningful atomic commits created on `main`.
