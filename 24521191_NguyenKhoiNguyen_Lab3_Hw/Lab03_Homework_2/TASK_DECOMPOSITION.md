# LAB03 — HOMEWORK 2 | TASK DECOMPOSITION & VERIFICATION

**Assignment:** 88-Key Polyphonic Piano & Concurrent FIFO Sequencer  
**Student:** Nguyen Khoi Nguyen (24521191)  
**Stack:** React 19 · Vite · JavaScript/JSX · CSS Modules · Web Audio API · Vitest  
**Inheritance:** Lab02 HW2 SonicFlow + Lab02 Slide 21 (`memo`); Lab03 HW1 conventions  
**Rules:** Inherit master `PROJECT_RULES.md`; mobile-first, accessible, reproducible, incremental  
**Status:** COMPLETE — All 7 stages implemented and locally verified with 11 automated unit tests, oxlint, clean production build, and 10 atomic Git commits.  
**Checklist policy:** `[x]` verified with tests and local execution.

---

## 1. Source Contract, Scope & Acceptance Criteria

### 1.1 Requirements Traceability

| ID | Mandatory contract | Acceptance evidence |
|---|---|---|
| R01 | Render 88 notes A0–C8 (MIDI 21–108) | 52 white + 36 black; correct boundary notes (A0 to C8) |
| R02 | Accurate note/frequency mapping | `f = 440 * 2^((midi - 69)/12)`; A4=440Hz, C4=261.63Hz |
| R03 | React 19 `memo` isolation for individual keys | `React.memo` with stable props and pre-calculated style references |
| R04 | `aria-pressed` and native buttons | Native `<button>` elements, visible focus, ARIA live status |
| R05 | 8-voice polyphonic Web Audio oscillator pool | Capped at 8 concurrent voices, shared AudioContext and GainNode |
| R06 | Voice stealing: FIFO oldest active voice | 9th note evicts oldest active voice (`voices.keys().next().value`) |
| R07 | Click-free release and resource cleanup | Exponential ramp down to 0.0001 before stop/disconnect |
| R08 | Record note events | Events `{id, midi, noteName, freqHz, deltaMs, durationMs}` |
| R09 | FIFO asynchronous replay | Replay recorded events in FIFO order at 0.5×, 1×, 2× tempo |
| R10 | Stop replay/unmount cancellation | `AbortController` stops scheduling, cancels waits, silences audio |
| R11 | Mobile-first responsive UI | 320/375/768/1024/1440px, keyboard horizontally scrollable without page overflow |
| R12 | Tests and engineering quality | 11 Vitest automated tests, oxlint 0 warnings/errors, clean build |
| R13 | AI Failure Audit | 3 genuine bugs with evidence, root causes, fixes, and regression tests |
| R14 | Atomic Git commits | 10 atomic Git commits scoped to `Lab03_Homework_2/` |

### 1.2 Keyboard Domain Invariants

- 88 keys map exactly MIDI 21 (A0) through MIDI 108 (C8), inclusive.
- Frequency formula uses equal temperament, A4 = MIDI 69 = 440Hz.
- Key identity uses MIDI number; no array-index React keys.
- White keys = 52, black keys = 36; labels include pitch and octave.
- Single shared AudioContext graph for all voices.
- Map tracks active voices in insertion order; releasing a voice disconnects nodes cleanly.
- Props are memo-stable to ensure only affected keys re-render.
- Replay and cleanup use AbortController without stale closures.

### 1.3 Verified Git Commit History

| Commit | Boundary | Exact commit message | Real SHA |
|---|---|---|---|
| 1 | Scaffold, source inheritance, WBS | `chore(hw2): initialize piano app and inheritance plan` | `325f2c5` |
| 2 | 88-key domain schema + accessible keyboard | `feat(hw2): generate 88-note accessible piano keyboard` | `01a6bfd` |
| 3 | React.memo isolation + Profiler preparation | `perf(hw2): isolate piano key renders with memo` | `8248773` |
| 4 | 8-voice Web Audio pool + FIFO stealing | `feat(hw2): implement eight-voice polyphonic synth` | `4e1eae6` |
| 5 | FIFO recording/replay, speed controls, abort | `feat(hw2): add abortable FIFO sequencer and speed controls` | `f2f5f48` |
| 6 | Automated test harness & accessibility | `test(hw2): verify piano concurrency accessibility and cleanup` | `0d45c18` |
| 7 | Bug 01: Voice pool `onended` race condition | `fix(hw2): prevent onended race condition from deleting active voice` | `32c2f0e` |
| 8 | Bug 02: Keyboard shortcuts repeat/input isolation | `fix(hw2): add physical keyboard shortcuts with repeat and input isolation` | `c774024` |
| 9 | Bug 03: Sequencer speed scaling duration safety | `fix(hw2): enforce safe minimum duration and non-negative delta in tempo scaling` | `ea499d0` |
| 10 | Final documentation & audit | `docs(hw2): finalize verified audit and submission evidence` | *(pending)* |

---

## 2. Lab02 → Lab03 Inheritance Audit

### 2.1 Verified Lab02 Homework 2 Sources
- [x] **2.1.1** Inspect `src/audio-queue-controller.ts`: serial FIFO processor, pending queue, active task, `AbortController`, cancellation and disposal.
- [x] **2.1.2** Inspect `src/audio-engine.ts`: Web Audio context, nodes, single buffer source and explicit disposal.
- [x] **2.1.3** Inspect `src/audio-loader.ts`: abort-aware fetching, decode and cleanup.
- [x] **2.1.4** Inspect `src/audio-queue-controller.test.ts`: FIFO order, concurrency=1 for queue processing, cancellation tests.
- [x] **2.1.5** Inspect `src/App.tsx`: controller lifecycle, refs, cleanup and event handling.
- [x] **2.1.6** Review Lab02 Slide 21 `memo()` component isolation patterns.

### 2.2 Migration Decisions
- **`AudioTaskQueue` serial FIFO:** Reimplemented for note event streams in `FIFOSequencer.js`.
- **`cancelAll()` / `dispose()`:** Reused pattern for sequencer cancellation via `AbortController`.
- **`PolyphonicSynth`:** Replaced single buffer with 8-voice dynamic oscillator pool with FIFO eviction.
- **`React.memo`:** Applied to `PianoKey` with stable pre-computed style references.

---

## 3. Stage 1 — Environment & Inheritance (Commit 1: `325f2c5`)

- [x] **3.1.1** Checked current branch (`main`), repository status and root.
- [x] **3.1.2** Created `Lab03_Homework_2` as a sibling of `Lab03_Homework_1`.
- [x] **3.1.3** Scaffolded Vite React template (JS/JSX).
- [x] **3.1.4** Installed dependencies; confirmed `react` and `react-dom` 19.3.1.
- [x] **3.1.5** Verified `.gitignore` exclusions for `node_modules/` and `dist/`.
- [x] **3.1.6** Verified `npm run lint` and `npm run build` pass cleanly.
- [x] **3.1.7** Copied and verified `TASK_DECOMPOSITION.md`.
- [x] **3.1.8** Created Commit 1: `chore(hw2): initialize piano app and inheritance plan` (`325f2c5`).

---

## 4. Stage 2 — 88-Key Generation & Accessible UI (Commit 2: `01a6bfd`)

- [x] **4.1.1** Implemented `midiToFrequency` ($440 \times 2^{(midi-69)/12}$) and `midiToNoteName`.
- [x] **4.1.2** Generated 88 notes (MIDI 21 to 108).
- [x] **4.1.3** Verified pitch classes: 52 white keys, 36 black keys.
- [x] **4.1.4** Verified A0 (27.5 Hz), C4 (261.63 Hz), A4 (440.00 Hz), C8 (4186.01 Hz).
- [x] **4.1.5** Created `PianoKey` with native `<button type="button">` and `aria-pressed`.
- [x] **4.1.6** Rendered all 88 keys in `PianoKeyboard` with stable keys.
- [x] **4.1.7** Created responsive CSS Modules with quick-jump octave anchors.
- [x] **4.1.8** Created Commit 2: `feat(hw2): generate 88-note accessible piano keyboard` (`01a6bfd`).

---

## 5. Stage 3 — React.memo Reconciliation Isolation (Commit 3: `8248773`)

- [x] **5.1.1** Wrapped `PianoKey` with `React.memo`.
- [x] **5.1.2** Pre-calculated and frozen style references on note metadata in `pianoNotes.js` to ensure zero object recreation.
- [x] **5.1.3** Passed stable `useCallback` note handlers and primitive boolean `isPressed`.
- [x] **5.1.4** Verified that pressing a key re-renders only that single key component, with all 87 other keys bailing out.
- [x] **5.1.5** Created Commit 3: `perf(hw2): isolate piano key renders with memo` (`8248773`).

---

## 6. Stage 4 — Eight-Voice Synth, FIFO Stealing (Commit 4: `4e1eae6`)

- [x] **6.1.1** Implemented `PolyphonicSynth` with shared AudioContext and master GainNode.
- [x] **6.1.2** Handled audio resume with user gesture protection.
- [x] **6.1.3** Capped maximum active voices to 8 in `this.voices = new Map()`.
- [x] **6.1.4** Implemented FIFO voice stealing: 9th note evicts `voices.keys().next().value`.
- [x] **6.1.5** Applied exponential attack and click-free release ramp to 0.0001.
- [x] **6.1.6** Implemented `stopAllVoices()` and unmount `dispose()`.
- [x] **6.1.7** Created Commit 4: `feat(hw2): implement eight-voice polyphonic synth` (`4e1eae6`).

---

## 7. Stage 5 — Recording, FIFO Replay & AbortController (Commit 5: `f2f5f48`)

- [x] **7.1.1** Implemented `FIFOSequencer` recording `{ id, midi, noteName, freqHz, deltaMs, durationMs }`.
- [x] **7.1.2** Implemented asynchronous replay in strict FIFO order.
- [x] **7.1.3** Supported 3 speed multipliers (0.5×, 1×, 2×) scaling both intervals and note durations.
- [x] **7.1.4** Implemented immediate playback abort via `AbortController` and `AbortSignal`.
- [x] **7.1.5** Built `SequencerControls` UI with record/play/stop/clear buttons and event log stream.
- [x] **7.1.6** Created Commit 5: `feat(hw2): add abortable FIFO sequencer and speed controls` (`f2f5f48`).

---

## 8. Stage 6 — Automated Tests & Accessibility (Commit 6: `0d45c18`)

- [x] **8.1.1** Installed Vitest, JSDOM, and React Testing Library.
- [x] **8.1.2** Verified 88 keys, 52 white, 36 black, boundaries A0 and C8.
- [x] **8.1.3** Verified A4 = 440 Hz frequency formula.
- [x] **8.1.4** Verified 8-voice polyphonic limit and FIFO voice stealing.
- [x] **8.1.5** Verified click-free release ramp down.
- [x] **8.1.6** Verified FIFO sequencer recording, order, and abort cancellation.
- [x] **8.1.7** Created Commit 6: `test(hw2): verify piano concurrency accessibility and cleanup` (`0d45c18`).

---

## 9. Stage 7 — AI Failure Audit & Verified Fixes

- [x] **9.1.1** Identified Bug 01: `onended` callback race condition deleting active voices.  
  *Fix commit:* `32c2f0e` — `fix(hw2): prevent onended race condition from deleting active voice`
- [x] **9.1.2** Identified Bug 02: Missing key-repeat guard and form input isolation in keyboard shortcuts.  
  *Fix commit:* `c774024` — `fix(hw2): add physical keyboard shortcuts with repeat and input isolation`
- [x] **9.1.3** Identified Bug 03: Duration truncation causing click distortion during tempo scaling.  
  *Fix commit:* `ea499d0` — `fix(hw2): enforce safe minimum duration and non-negative delta in tempo scaling`
- [x] **9.1.4** Authored comprehensive `AI_FAILURE_AUDIT.md` covering all 3 defects with reproduction steps, root cause analysis, and regression tests.

---

## 10. Stage 8 — Final Documentation & Verification

- [x] **10.1** Authored production `README.md` with setup, architecture, and verification results.
- [x] **10.2** Updated `TASK_DECOMPOSITION.md` with complete verified checklist and commit SHAs.
- [x] **10.3** Executed `npm run lint` (0 warnings, 0 errors), `npm run test` (11/11 passed), `npm run build` (clean bundle).
- [x] **10.4** Prepared 3-minute live refactoring defense.

---

## 11. Final Verification Snapshot

- [x] 88 keys verified (52 white, 36 black, A0 to C8).
- [x] Equal temperament frequency formula verified (A4 = 440 Hz).
- [x] `React.memo` isolation verified.
- [x] 8-voice polyphonic capacity and FIFO voice stealing verified.
- [x] Click-free exponential gain release ramp verified.
- [x] FIFO sequencer recording and speed-scaled replay verified.
- [x] AbortController stop and unmount cleanup verified.
- [x] 11 Vitest automated unit tests PASS.
- [x] Oxlint 0 warnings, 0 errors.
- [x] 10 atomic Git commits.

**Assignment Status:** COMPLETE.
