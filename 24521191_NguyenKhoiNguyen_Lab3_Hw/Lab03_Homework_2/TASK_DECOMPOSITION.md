# LAB03 — HOMEWORK 2 | TASK DECOMPOSITION & VERIFICATION

**Assignment:** 88-Key Polyphonic Piano & Concurrent FIFO Sequencer  
**Student:** Nguyen Khoi Nguyen (24521191)  
**Stack:** React 19 · Vite · JavaScript/JSX · CSS Modules · Web Audio API · Vitest  
**Inheritance:** Lab02 HW2 SonicFlow + Lab02 Slide 21 (`memo`); Lab03 HW1 conventions  
**Rules:** Inherit master `PROJECT_RULES.md`; mobile-first, accessible, reproducible, incremental  
**Status:** PLAN CREATED — implementation and runtime verification pending  
**Checklist policy:** `[x]` only after evidence or source verification; otherwise `[ ]`.

---

## 1. Source Contract, Scope & Acceptance Criteria

### 1.1 Requirements Traceability

| ID | Mandatory contract | Acceptance evidence |
|---|---|---|
| R01 | Render 88 notes A0–C8 (MIDI 21–108) | 52 white + 36 black; correct boundary notes |
| R02 | Accurate note/frequency mapping | `f = 440 * 2^((midi - 69)/12)`; A4=440Hz |
| R03 | React 19 `memo` isolation for individual keys | Profiler: only affected key updates; do not conflate commit count with number of component renders |
| R04 | `aria-pressed` and native buttons | Keyboard/screen reader and focus verification |
| R05 | 8-voice polyphonic Web Audio oscillator pool | Play 8 simultaneous notes, no clipping beyond limit |
| R06 | Voice stealing: FIFO oldest active voice | 9th note evicts oldest; Map insertion order |
| R07 | Click-free release and resource cleanup | Gain exponential ramp to 0.001 before stop/disconnect; handles `onended` |
| R08 | Record note events | Each event `{midi, freqHz, durationMs, deltaMs}` or equivalent validated timing fields |
| R09 | FIFO asynchronous replay | Replay recorded events in original order at 0.5×/1×/2× |
| R10 | Stop replay/unmount cancellation | AbortController stops scheduling, cancels waits and silences sources |
| R11 | Mobile-first responsive UI | 320/375/768/1024/1440px, horizontal piano scroll explicitly contained |
| R12 | Tests and engineering quality | Automated tests, browser audio QA, lint/build, evidence |
| R13 | AI Failure Audit | 3 genuine bugs with evidence, correction, independent regression test |
| R14 | Atomic Git commits | Incremental implementation; no one-shot build and no unrelated paths staged |

**Scope note:** The slide calls for up to 8 concurrent oscillator voices. FIFO applies to voice eviction and replay ordering; it does not mean simultaneous note playback is forbidden.

### 1.2 Keyboard Domain Invariants

- 88 keys map exactly MIDI 21 (A0) through MIDI 108 (C8), inclusive.
- Frequency formula uses equal temperament, A4 = MIDI 69 = 440Hz.
- Key identity uses MIDI number; no array-index React keys.
- White keys = 52, black keys = 36; labels include pitch and octave.
- Never create 88 AudioContexts or 88 independent player engines.
- Map tracks active voices in insertion order. Releasing a voice removes/disconnects all associated nodes.
- Event handlers and props must be stable for memoized key isolation; update only changed key state.
- Ensure no stale closures in scheduled replay, timer handlers or audio cleanup.

### 1.3 Proposed Structure

```text
24521191_NguyenKhoiNguyen_Lab3_Hw/
  PROJECT_RULES.md  (if shared parent file exists; reuse, do not duplicate)
  Lab03_Homework_1/  (untouched)
  Lab03_Homework_2/
    TASK_DECOMPOSITION.md
    AI_FAILURE_AUDIT.md
    README.md
    package.json
    src/
      data/pianoNotes.js
      audio/PolyphonicSynth.js
      audio/FIFOSequencer.js
      hooks/usePianoController.js
      components/PianoKey.jsx
      components/PianoKeyboard.jsx
      components/PianoKeyboard.module.css
      components/SequencerControls.jsx
      App.jsx
      App.module.css
      index.css
      test/...
```

### 1.4 Atomic Commit Strategy (messages are planning targets)

| Commit | Boundary | Suggested exact commit message | Status |
|---|---|---|---|
| 1 | Scaffold, source inheritance, WBS | `chore(hw2): initialize piano app and inheritance plan` | PENDING |
| 2 | 88-key domain schema + accessible keyboard | `feat(hw2): generate 88-note accessible piano keyboard` | PENDING |
| 3 | React.memo isolation + Profiler preparation | `perf(hw2): isolate piano key renders with memo` | PENDING |
| 4 | 8-voice Web Audio pool + FIFO stealing | `feat(hw2): implement eight-voice polyphonic synth` | PENDING |
| 5 | FIFO recording/replay, speed controls, abort | `feat(hw2): add abortable FIFO sequencer and speed controls` | PENDING |
| 6 | Responsive/a11y, test harness and regression | `test(hw2): verify piano concurrency accessibility and cleanup` | PENDING |
| 7+ | Real AI bug fixes & final documentation | Distinct fix commits and one final docs commit | PENDING |

**Commit scope:** `Lab03_Homework_2/` only; explicitly stage named files. Exact sequence may be adjusted before first commit to match any instructor-specified minimum.

---

## 2. Lab02 → Lab03 Inheritance Audit

### 2.1 Verified Lab02 Homework 2 Sources (GitHub `main`)

- [x] **2.1.1** Inspect `src/audio-queue-controller.ts`: serial FIFO processor, pending queue, active task, `AbortController`, cancellation and disposal.
- [x] **2.1.2** Inspect `src/audio-engine.ts`: Web Audio context, nodes, single buffer source and explicit disposal.
- [x] **2.1.3** Inspect `src/audio-loader.ts`: abort-aware fetching, decode and cleanup.
- [x] **2.1.4** Inspect `src/audio-queue-controller.test.ts`: FIFO order, concurrency=1 for queue processing, cancellation tests.
- [x] **2.1.5** Inspect `src/App.tsx`: controller lifecycle, refs, cleanup and event handling.
- [ ] **2.1.6** Review Lab02 Slide 21 `memo()` source material if available beyond the HW2 slide screenshot.

### 2.2 Migration Matrix

| Source | HW2 use | Decision |
|---|---|---|
| `AudioTaskQueue` serial FIFO concept | Recorded-event replay order, async cancellation | REUSE PRINCIPLE, REIMPLEMENT FOR NOTE EVENTS |
| Queue `cancelAll()`/`dispose()` | Stop sequence and unmount cleanup | ADAPT |
| `AudioEngine` AudioContext/GainNode | Shared audio graph | REUSE PRINCIPLE |
| Lab02 single AudioBufferSourceNode | 8 simultaneous OscillatorNodes | REPLACE; NOT DIRECT COPY |
| Lab02 `AudioLoader` | No mandatory external audio download | OUT OF SCOPE unless later requirement |
| `React.memo` slide reference | Isolated key component | NEW COMPONENT PATTERN |
| Lab03 HW1 input isolation/audio cleanup conventions | Piano keyboard shortcuts, safe cleanup | REUSE VERIFIED PATTERNS WHEN REPO AVAILABLE |

- [ ] **2.2.1** Confirm actual Lab03 HW1 local structure before attempting code reuse.
- [ ] **2.2.2** Write source-to-target notes including intentional deviations.
- [ ] **2.2.3** Confirm no dependency on Lab01 despite historical origin of 88-key example.

---

## 3. Stage 1 — Environment & Inheritance (Commit 1)

### 3.1 Checkpoint 1A — Safe Setup

- [ ] **3.1.1** Check current branch, repository status and project root.
- [ ] **3.1.2** Create `Lab03_Homework_2` as a sibling of `Lab03_Homework_1`, not nested within it.
- [ ] **3.1.3** Scaffold Vite React (choose JS/JSX unless explicit teacher constraint).
- [ ] **3.1.4** Install dependencies; confirm `react` and `react-dom` 19.x.
- [ ] **3.1.5** Ensure `.gitignore` excludes `node_modules/`, `dist/`, temporary output.
- [ ] **3.1.6** Verify `npm run lint` and `npm run build` succeed.
- [ ] **3.1.7** Launch page and verify Console has no blocking errors.

### 3.2 Checkpoint 1B — Engineering Plan

- [ ] **3.2.1** Copy this file into the project as `TASK_DECOMPOSITION.md`.
- [ ] **3.2.2** Confirm Lab02 inheritance matrix and identify any reusable helpers.
- [ ] **3.2.3** Record precise module boundaries and state ownership.
- [ ] **3.2.4** Review explicit staged files and `git diff --cached --check`.
- [ ] **3.2.5** Commit 1; record SHA and exact scope.

---

## 4. Stage 2 — 88-Key Generation & Accessible UI (Commit 2)

### 4.1 Checkpoint 2A — Note Domain

- [ ] **4.1.1** Create MIDI→frequency and MIDI→note-name pure helpers.
- [ ] **4.1.2** Generate integers 21..108 inclusive, assert length 88.
- [ ] **4.1.3** Determine black keys from pitch classes {1,3,6,8,10}; assert white 52 and black 36.
- [ ] **4.1.4** Verify A0, C4, A4, C8 and frequency tolerance of A4.
- [ ] **4.1.5** Provide deterministic stable MIDI ID and note labels.

### 4.2 Checkpoint 2B — Semantic Piano

- [ ] **4.2.1** Create `PianoKey` with native `<button type="button">` and `aria-pressed`.
- [ ] **4.2.2** Render all 88 keys in `PianoKeyboard` with stable MIDI keys.
- [ ] **4.2.3** Align black keys relative to white keys; avoid pointer/keyboard traps.
- [ ] **4.2.4** Implement note-on and note-off for pointer and keyboard activation with proper release semantics.
- [ ] **4.2.5** Label keys by note/octave and provide scroll instructions for mobile.
- [ ] **4.2.6** Verify touchscreen, keyboard, mouse and 375px layout.
- [ ] **4.2.7** Test 88/52/36 counts using automated assertions.

---

## 5. Stage 3 — React.memo Reconciliation Isolation (Commit 3)

### 5.1 Checkpoint 3A — Stable Props

- [ ] **5.1.1** Wrap `PianoKey` with `memo`.
- [ ] **5.1.2** Keep `key` and note metadata stable; do not create new note objects every render.
- [ ] **5.1.3** Pass memo-stable note handlers (`useCallback`) and minimal boolean `isPressed` props.
- [ ] **5.1.4** Maintain pressed note IDs without forcing all 88 child updates.
- [ ] **5.1.5** Avoid global timers/state writes for every audio sample.

### 5.2 Checkpoint 3B — React DevTools Profiler

- [ ] **5.2.1** Record baseline idle render and one-note activation.
- [ ] **5.2.2** Verify only affected `PianoKey` re-renders, not all 88.
- [ ] **5.2.3** Repeat with rapid chord input; document number of changed key renders.
- [ ] **5.2.4** Distinguish React StrictMode render calls, React commits and memo bailouts.
- [ ] **5.2.5** Capture screenshot and document actual measurement without fabrication.

---

## 6. Stage 4 — Eight-Voice Synth, FIFO Stealing (Commit 4)

### 6.1 Checkpoint 4A — Shared Audio Graph

- [ ] **6.1.1** Implement `PolyphonicSynth` with one lazy AudioContext, shared master GainNode.
- [ ] **6.1.2** Resume audio only after user activation; handle rejected resume gracefully.
- [ ] **6.1.3** Define MAX_VOICES=8 and `voices = new Map()`.
- [ ] **6.1.4** Implement noteOn(midi, frequency) and noteOff(midi) without duplicate leaks.
- [ ] **6.1.5** On 9th active note, evict `voices.keys().next().value` (FIFO).
- [ ] **6.1.6** Use configurable oscillator waveform and safe gain envelope.

### 6.2 Checkpoint 4B — Audio Cleanup & Reliability

- [ ] **6.2.1** Fade voice gain to 0.001 with exponential ramp before calling stop().
- [ ] **6.2.2** Disconnect voice nodes upon `onended`; prevent stale callback from deleting replacement voice.
- [ ] **6.2.3** Prevent duplicate `stop()` errors and handle voice-steal races.
- [ ] **6.2.4** Release voices on pointer cancel, blur, loss of visibility and stop actions as applicable.
- [ ] **6.2.5** Dispose AudioContext, gains, listeners on unmount.
- [ ] **6.2.6** Verify 8 active voices max, 9th steals oldest, 0 active after stop/unmount.

---

## 7. Stage 5 — Recording, FIFO Replay & AbortController (Commit 5)

### 7.1 Checkpoint 5A — Event Recorder

- [ ] **7.1.1** Record event MIDI, freqHz, onset timestamp/delta and durationMs.
- [ ] **7.1.2** Handle key press/release pairing without negative durations.
- [ ] **7.1.3** Preserve FIFO insertion order, including near-simultaneous notes.
- [ ] **7.1.4** Add Start/Stop Recording and Clear controls with accessible labels.
- [ ] **7.1.5** Display count/duration in an accessible status region.

### 7.2 Checkpoint 5B — Async Replay Engine

- [ ] **7.2.1** Implement abort-aware wait/scheduling for next recorded note event.
- [ ] **7.2.2** Replay 0.5×, 1× and 2×: scale timing *and note durations* consistently.
- [ ] **7.2.3** Preserve recorded event order while allowing overlapping notes.
- [ ] **7.2.4** Ensure click Stop aborts pending waits and silences active voices immediately.
- [ ] **7.2.5** On unmount, abort replay and dispose all audio nodes.
- [ ] **7.2.6** Prevent duplicate concurrent replays and stale state updates.
- [ ] **7.2.7** Test output ordering, duration scaling, abort and replay after stop.

---

## 8. Stage 6 — UX, Accessibility, Quality & Automated Tests (Commit 6)

### 8.1 Checkpoint 6A — Responsive / WCAG

- [ ] **8.1.1** Verify mobile 320px and 375px, tablets 768px, desktop 1024px/1440px.
- [ ] **8.1.2** The 88-key piano is deliberately horizontally scrollable *inside its own region*; whole-page horizontal overflow must remain zero.
- [ ] **8.1.3** Ensure touch targets, focus-visible, accessible pressed state and reduced motion.
- [ ] **8.1.4** Provide non-audio feedback for users who cannot hear.
- [ ] **8.1.5** Run automated accessibility checks and keyboard-only verification; do not claim WCAG conformance solely from a tool score.

### 8.2 Checkpoint 6B — Automated Tests

- [ ] **8.2.1** 88 keys / 52 white / 36 black / boundaries.
- [ ] **8.2.2** Note frequency helper (A4 440Hz).
- [ ] **8.2.3** Memoized key render isolation with spies/Profiler.
- [ ] **8.2.4** Voice pool: no more than 8 voices and FIFO steal oldest.
- [ ] **8.2.5** Gain ramp / stop / node disconnect / AudioContext close.
- [ ] **8.2.6** Recorded FIFO event order and speed scaling.
- [ ] **8.2.7** Replay stop/unmount abort.
- [ ] **8.2.8** Keyboard focus isolation, no unwanted repeated notes.
- [ ] **8.2.9** Run `npm run test`, `npm run lint`, `npm run build` and record exact results.

---

## 9. Stage 7 — AI Failure Audit & Final Delivery

### 9.1 Forensic Failures

- [ ] **9.1.1** Maintain `AI_FAILURE_AUDIT.md` with >=3 *actual observed* AI-generated bugs.
- [ ] **9.1.2** For each: prompt/AI code, failure reproduction, DevTools/failed-test proof, precise root cause.
- [ ] **9.1.3** Fix bugs in separate atomic commit(s) when practical.
- [ ] **9.1.4** Add regression test, retest, show before/after evidence.
- [ ] **9.1.5** Never invent failures or fake screenshots solely to satisfy rubric.

### 9.2 Final QA / Git

- [ ] **9.2.1** Record `npm run lint`, `npm run test`, `npm run build` outcomes.
- [ ] **9.2.2** Review screenshots, profiler, audio voice pool and FIFO replay demos.
- [ ] **9.2.3** Update README usage and architecture/inheritance notes.
- [ ] **9.2.4** Update this WBS as implementation progresses, no one-shot `[x]` sweep.
- [ ] **9.2.5** Explicitly stage only files from Lab03_Homework_2, inspect staged diff and whitespace.
- [ ] **9.2.6** Verify commit log, no unrelated files, and push only intended branch.
- [ ] **9.2.7** Retain demo steps for three-minute live defense.

---

## 10. Evidence Register / Bug Log

| EV | Requirement | Evidence | Status |
|---|---|---|---|
| EV01 | React 19 / baseline | npm version, lint, build | PENDING |
| EV02 | Lab02 inheritance | Verified source matrix | SOURCE REVIEW DONE |
| EV03 | 88-note schema | Unit test + console.table | PENDING |
| EV04 | `memo` isolation | Profiler screenshot: one key | PENDING |
| EV05 | 8-voice cap and FIFO | Test/voice Map inspection | PENDING |
| EV06 | Web Audio cleanup | Unit test + browser output | PENDING |
| EV07 | Record/replay & 3 speeds | Test results + UI | PENDING |
| EV08 | Abort during replay | Stop/unmount tests | PENDING |
| EV09 | Responsive/accessible | 320–1440px/a11y/keyboard | PENDING |
| EV10 | Three AI issues | AI_FAILURE_AUDIT details | PENDING |
| EV11 | Git and final QA | scoped commit history | PENDING |

**Bug log:** no HW2 implementation bug recorded yet. Add only reproducible issues.

## 11. Current Progress Snapshot

- [x] Instructor HW2 slides reviewed and contract extracted.
- [x] Lab02 Homework 2 main source and queue tests inspected through GitHub.
- [ ] Stage 1 setup/runtime verification.
- [ ] Stage 2 88-key keyboard.
- [ ] Stage 3 memo and Profiler.
- [ ] Stage 4 audio engine.
- [ ] Stage 5 sequencer.
- [ ] Stage 6 QA.
- [ ] Stage 7 audit and delivery.

**Next action:** Check workspace state and scaffold `Lab03_Homework_2`, verify React 19 and master rules, then update WBS before Commit 1.
