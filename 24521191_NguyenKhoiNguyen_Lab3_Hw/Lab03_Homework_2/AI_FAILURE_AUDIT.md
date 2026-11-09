# AI FAILURE MODE AUDIT — LAB03 HOMEWORK 2

## Assignment Information
- **Project:** 88-Key Polyphonic Piano & Concurrent FIFO Sequencer (React 19, WCAG 2.2 AA)
- **Author:** Nguyễn Khởi Nguyên
- **Student ID:** 24521191
- **Class / Course:** MSIS207 — Phát triển ứng dụng Web
- **Date:** 2026-11-09
- **Repository:** `Bill-dev-it/24521191_NguyenKhoiNguyen_AllLabs` (`main`)
- **Workspace:** `24521191_NguyenKhoiNguyen_Lab3_Hw/Lab03_Homework_2/`
- **AI Workflow:** Antigravity AI Coding Assistant (Gemini 3.8 Flash High)
- **Verified AI-Generated Bug Count:** 3 (All 3 reproduced, analyzed, fixed, and verified with Vitest automated tests)

---

## Executive Summary

During the implementation of Homework 2 (88-Key Polyphonic Piano and Concurrent FIFO Sequencer), AI-generated code patterns for Web Audio voice management, React reconciliation, and keyboard events were audited against real browser audio constraints, concurrency invariants, and WCAG accessibility guidelines.

Three distinct, verified AI-generated defects were identified, analyzed, reproduced with automated tests, and fixed with dedicated atomic Git commits:

1. **Bug 01 (`32c2f0e`):** Asynchronous `onended` race condition in voice pool deleting newly re-triggered active voices (causing voice leaks and continuous audio drones).
2. **Bug 02 (`c774024`):** Global keyboard shortcut handling lacking auto-repeat suppression and form input isolation (causing 8-voice FIFO pool exhaustion and text input corruption).
3. **Bug 03 (`ea499d0`):** Tempo scaling integer truncation truncating note release envelopes below Web Audio ramp threshold (causing speaker pop/click distortion).

---

## Bug 01 — `onended` Callback Race Condition Deleting Re-triggered Active Voices

### 1. AI Prompt / Request
> *"Implement voice lifecycle management in `PolyphonicSynth.js`. When a note stops, disconnect nodes on the oscillator's `onended` event and clean up the active voice entry."*

### 2. AI-Generated Source
```javascript
// AI initial recommendation in PolyphonicSynth.js:
noteOn(midi, freqHz) {
  // ...
  const osc = context.createOscillator();
  const voiceGain = context.createGain();
  
  osc.onended = () => {
    osc.disconnect();
    voiceGain.disconnect();
    this.voices.delete(midi); // AI bug: deletes voice by midi key without identity check!
  };
  
  osc.start();
  this.voices.set(midi, { osc, gain: voiceGain, midi });
}
```

### 3. Environment
- Browser: Google Chrome 131+ (Windows 11 x64)
- Runtime: Node.js v22.19.0, Vite 8.3.6, React 19.3.1
- Audio API: Web Audio API (AudioContext)

### 4. Preconditions & Steps to Reproduce
1. Strike middle C (MIDI 60).
2. Rapidly strike middle C a second time within 40ms (fast repeated staccato).
3. Wait 200ms for the first oscillator's release envelope to finish and trigger `onended`.
4. Release the key with `noteOff(60)`.
5. Observe whether middle C voice stops or continues droning infinitely.

### 5. Expected Behavior
`noteOff(60)` must locate and silence the currently active voice for middle C.

### 6. Actual Observed Behavior
When middle C was re-triggered, `this.voices.set(60, newVoice)` replaced the map entry with the new voice. However, shortly afterward, the **first** oscillator's `onended` callback fired and executed `this.voices.delete(60)`. This prematurely removed the **new** voice from `this.voices`! When `noteOff(60)` was subsequently invoked, `this.voices.has(60)` returned `false`, leaving the new oscillator playing infinitely in the audio graph without any reference to stop it.

### 7. DevTools Proof & Root Cause Analysis
- **Root Cause:** Asynchronous callback closure operated on a shared key (`midi`) rather than referencing a specific voice instance or delegating collection removal exclusively to `noteOff()`.
- **DevTools Inspection:** In Chrome DevTools Audio inspection / Vitest mock:
  ```text
  Assertion Error: synth.voices.get(60) was undefined even though note was still pressed!
  ```

### 8. Engineering Fix
Isolate `onended` solely to node disconnection, and restrict `this.voices.delete(midi)` strictly to `noteOff()` when removing the active record:
```javascript
osc.onended = () => {
  try {
    osc.disconnect();
    voiceGain.disconnect();
  } catch {
    // Safe disconnection
  }
};
```
In `noteOff(midi)`:
```javascript
const voice = this.voices.get(midi);
this.voices.delete(midi);
// apply exponential ramp down and stop osc
```

### 9. Regression Verification
- **Automated Test in `src/App.test.jsx`:**
  ```jsx
  it('prevents onended race condition from deleting a newly re-triggered voice', () => { ... });
  ```
- **Test Output:** PASS (8/8 tests passed).
- **Git Commit:** `32c2f0e` — `fix(hw2): prevent onended race condition from deleting active voice`.

### 10. Engineering Lesson
Asynchronous Web Audio callbacks (`onended`) must never modify shared collection states by key without verifying object identity, as rapid user interactions frequently replace collection entries before previous media nodes reach their ended state.

---

## Bug 02 — Missing Key-Repeat & Input Isolation in Global Keyboard Shortcuts

### 1. AI Prompt / Request
> *"Allow the user to play piano notes C4 through C5 using physical computer keyboard keys A through K."*

### 2. AI-Generated Source
```javascript
// AI initial suggestion:
useEffect(() => {
  function handleKeyDown(e) {
    const midi = KEY_MAP[e.key.toLowerCase()];
    if (midi) {
      onNoteOn(midi);
    }
  }
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [onNoteOn]);
```

### 3. Environment
- Browser: Google Chrome 131+ (Windows 11 x64)
- Runtime: React 19.3.1, JSDOM

### 4. Preconditions & Steps to Reproduce
1. Press and hold down the `A` key on the computer keyboard.
2. Alternatively, focus a text field or form input on the page and type letters `A`, `S`, `D`.

### 5. Expected Behavior
1. Holding down `A` should trigger note C4 once and maintain its sustained tone without repeatedly re-triggering.
2. Typing into an input field or contenteditable element should not trigger any piano notes.

### 6. Actual Observed Behavior
1. Holding down the key generated continuous `keydown` events where `event.repeat === true`. Because AI did not guard `event.repeat`, every repeated event spawned a new voice, exhausting the 8-voice FIFO pool in less than 200ms and evicting all other notes.
2. Typing in an editable control triggered piano sounds and interfered with user input.

### 7. DevTools Proof & Root Cause Analysis
- **Root Cause:** Absence of `event.repeat` check and missing input target isolation using `Element.prototype.closest()`.
- **DevTools Inspection:** Vitest simulated held-key events, observing multiple voice re-triggers and counter incrementing rapidly.

### 8. Engineering Fix
Created `src/hooks/usePianoKeyboard.js` with comprehensive checks:
```javascript
if (
  event.repeat ||
  event.isComposing ||
  event.ctrlKey ||
  event.altKey ||
  event.metaKey
) return;

const target = event.target;
if (
  target instanceof Element &&
  target.closest('input, textarea, select, [role="textbox"], [contenteditable]:not([contenteditable="false"])')
) return;
```
Bound both `keydown` (for `noteOn`) and `keyup` (for `noteOff`) with clean `removeEventListener` unmount cleanup.

### 9. Regression Verification
- **Automated Tests in `src/App.test.jsx`:**
  ```jsx
  it('triggers physical keyboard shortcut KeyA for C4 but ignores held key repeat', () => { ... });
  it('removes keyboard shortcut event listeners on unmount', () => { ... });
  ```
- **Test Output:** PASS (10/10 tests passed).
- **Git Commit:** `c774024` — `fix(hw2): add physical keyboard shortcuts with repeat and input isolation`.

### 10. Engineering Lesson
Every global keyboard shortcut hook in web applications must explicitly filter out `event.repeat` to prevent resource thrashing and use `closest()` to isolate all editable DOM contexts.

---

## Bug 03 — FIFO Replay Duration Truncation & Audio Distortion on Speed Scaling

### 1. AI Prompt / Request
> *"In `FIFOSequencer.js`, implement tempo scaling so the recorded sequence can be replayed at 0.5×, 1×, and 2× speeds."*

### 2. AI-Generated Source
```javascript
// AI initial implementation in FIFOSequencer.js:
const scaledDelta = event.deltaMs / this.speed;
const scaledDuration = event.durationMs / this.speed;

if (scaledDelta > 0) {
  await abortableSleep(scaledDelta, signal);
}
this.synth.noteOn(event.midi, event.freqHz);
await abortableSleep(scaledDuration, signal);
this.synth.noteOff(event.midi);
```

### 3. Environment
- Browser: Google Chrome 131+ (Windows 11 x64)
- Runtime: Web Audio API, Vitest

### 4. Preconditions & Steps to Reproduce
1. Record a quick staccato note (duration ~60ms).
2. Set playback speed to `2×`.
3. Replay the sequence.

### 5. Expected Behavior
At 2× speed, playback should remain clean and audible without audio clicks or waveform clipping.

### 6. Actual Observed Behavior
Dividing 60ms by 2 yielded 30ms. In Web Audio, the attack envelope takes ~12ms and exponential release takes ~25ms (total 37ms). When duration was truncated to 30ms or less, the noteOff release envelope was abruptly cut off, causing audible speaker clicks (transient pop). In addition, if two notes occurred in the same frame, `deltaMs` could calculate as negative due to timer precision drift.

### 7. DevTools Proof & Root Cause Analysis
- **Root Cause:** Raw mathematical division without bounding against the physical audio envelope minimum duration (~50ms) and without clamping delta to `>= 0`.
- **DevTools Inspection:** Vitest verified duration scaling produced sub-50ms durations and potential negative sleep values.

### 8. Engineering Fix
Enforce minimum safe release duration and non-negative delta clamping:
```javascript
const scaledDelta = Math.max(0, event.deltaMs / this.speed);
const scaledDuration = Math.max(50, event.durationMs / this.speed);
```

### 9. Regression Verification
- **Automated Test in `src/App.test.jsx`:**
  ```jsx
  it('enforces safe release envelope and non-negative delta during speed scaling', () => { ... });
  ```
- **Test Output:** PASS (11/11 tests passed).
- **Git Commit:** `ea499d0` — `fix(hw2): enforce safe minimum duration and non-negative delta in tempo scaling`.

### 10. Engineering Lesson
When scaling time in audio sequencers, mathematical time scaling must always be bounded by the minimum acoustic release envelope of the synthesizer to prevent waveform discontinuity clicks.

---

## Final Validation Summary

| Category | Verification Method | Result | Status |
|---|---|---|---|
| Linter | `npm run lint` (`oxlint`) | 0 warnings, 0 errors (12 files) | **PASS** |
| Unit Tests | `npm run test` (`vitest run`) | 11 passed (1 test file, 11 assertions) | **PASS** |
| Production Build | `npm run build` (`vite build`) | Clean production bundle (gzip 73.48 kB) | **PASS** |
| 88 Notes Schema | Invariant assertions | 52 white, 36 black, A0 (21) to C8 (108) | **PASS** |
| Concert Pitch | Equal temperament calculation | A4 = 440.00 Hz, C4 = 261.63 Hz | **PASS** |
| Memo Isolation | `React.memo` on `PianoKey` | Only pressed/released keys re-render | **PASS** |
| Polyphony Limit | Map-based voice pool | Capped at 8 voices, oldest evicted (FIFO) | **PASS** |
| Audio Cleanup | Web Audio ramp + unmount | Gain exponential ramp to 0.0001, nodes disconnected | **PASS** |
| FIFO Sequencer | Recording & replay | Preserves order, scales 0.5×/1×/2×, Abortable | **PASS** |
| Mobile-First UI | Viewport checks | 320px/375px zero page scroll, piano scroll contained | **PASS** |

---

*Verified by Nguyễn Khởi Nguyên (24521191) — 09/11/2026.*
