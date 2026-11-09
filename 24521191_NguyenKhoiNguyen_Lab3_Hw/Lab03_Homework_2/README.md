# Lab03 Homework 2 — 88-Key Polyphonic Piano & Concurrent FIFO Sequencer

## Overview
A production-grade, accessible 88-key piano application (A0 to C8, MIDI 21–108) featuring an 8-voice polyphonic synthesizer with FIFO voice stealing, click-free exponential gain release, React 19 `memo` reconciliation isolation, and an abortable concurrent FIFO sequencer supporting 0.5×, 1×, and 2× playback speed multipliers.

## Stack & Architecture
- **Framework:** React 19 (`19.3.1`), Vite 8.3.6
- **Language:** JavaScript / JSX
- **Styling:** CSS Modules, Mobile-First (320px, 375px, 768px, 1024px, 1440px)
- **Audio Engine:** Web Audio API (`AudioContext`, `OscillatorNode`, `GainNode`, `AnalyserNode`)
- **Testing:** Vitest, React Testing Library, JSDOM

## Features & Implementation
1. **88 Piano Notes (A0–C8):**
   - 52 white keys, 36 black keys.
   - Frequency calculated using standard equal temperament: $f = 440 \times 2^{(midi - 69)/12}$.
   - Concert pitch A4 = 440.00 Hz, Middle C = C4 = 261.63 Hz.
2. **React 19 Memoized Reconciliation Isolation:**
   - `PianoKey` wrapped with `React.memo` with stable props and pre-calculated style references.
   - Striking or releasing a note triggers re-rendering only for the affected key, preventing unnecessary reconciliation across all 88 keys.
3. **8-Voice Polyphonic Synthesizer with FIFO Voice Stealing:**
   - Up to 8 simultaneous voices playing concurrently.
   - When the 9th note is played while 8 voices are active, the oldest active voice is evicted in strict FIFO order (`voices.keys().next().value`).
   - Click-free release envelope ramps gain exponentially down to 0.0001 over 180ms (or 25ms on eviction) before stopping the oscillator and disconnecting nodes.
4. **Concurrent FIFO Sequencer with Abortable Replay:**
   - Real-time event recorder capturing `{ id, midi, noteName, freqHz, deltaMs, durationMs }`.
   - Asynchronous replay engine executing events in FIFO order.
   - Tempo scaling: 0.5× (Half speed), 1× (Normal speed), 2× (Double speed) scaling both intervals and durations.
   - Instant stop and unmount cancellation using `AbortController` and `AbortSignal`.
5. **Accessibility & Responsive Design:**
   - Full ARIA markup: `aria-pressed`, `role="toolbar"`, `role="status"`, `aria-live="polite"`.
   - Visible keyboard focus rings (`:focus-visible`).
   - The 88-key piano is contained in a horizontally scrollable area with smooth scrolling and quick-jump octave anchors, maintaining zero horizontal overflow on the root document for mobile devices (320px/375px).

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests
npm run test

# Run linter
npm run lint

# Production build
npm run build
```

## Verification Results
- **Automated Tests:** 11 / 11 tests passed (100%).
- **Linter:** 0 warnings, 0 errors (`oxlint`).
- **Production Build:** Clean bundle generated with gzip size ~73.48 kB.

## Forensic AI Failure Audit
Documented in `AI_FAILURE_AUDIT.md`:
1. `32c2f0e`: Fixed `onended` callback race condition deleting active voices.
2. `c774024`: Added physical keyboard shortcuts with repeat guard and input isolation.
3. `ea499d0`: Enforced safe minimum release envelope duration and non-negative delta in tempo scaling.

## Author
- Nguyễn Khôi Nguyên — MSSV: 24521191
- Trường Đại học Công nghệ Thông tin — ĐHQG-HCM (UIT)
