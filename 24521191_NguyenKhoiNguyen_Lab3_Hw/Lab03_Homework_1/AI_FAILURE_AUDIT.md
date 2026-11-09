# AI FAILURE MODE AUDIT — LAB03 HOMEWORK 1

## Assignment Information
- **Project:** Production Studio Drum Kit (React 19, WCAG 2.2 AA)
- **Author:** Nguyễn Khởi Nguyên
- **Student ID:** 24521191
- **Class / Course:** MSIS207 — Phát triển ứng dụng Web
- **Date:** 2026-11-09
- **Repository:** `Bill-dev-it/24521191_NguyenKhoiNguyen_AllLabs` (`main`)
- **Workspace:** `24521191_NguyenKhoiNguyen_Lab3_Hw/Lab03_Homework_1/`
- **AI Workflow:** Antigravity AI Coding Assistant (Gemini 3.8 Flash High)
- **Verified AI-Generated Bug Count:** 3 (All 3 reproduced, analyzed, fixed, and verified by Vitest)

---

## Executive Summary

During the development of Homework 1 (Production Studio Drum Kit), AI code generation was subjected to rigorous verification against WCAG 2.2 AA accessibility guidelines, React 19 concurrent lifecycle standards, and browser Web Audio security policies.

Three genuine AI-generated failure modes were captured in the AI code suggestions, verified through automated unit tests and DevTools inspection, and resolved with dedicated atomic Git fix commits:

1. **Bug 01 (`8eab9d6`):** Incomplete input isolation selector hijacking keyboard events in `contenteditable`, `searchbox`, and `combobox` widgets.
2. **Bug 02 (`5159053`):** Unbounded timer creation and race conditions causing visual flickering and unmount memory leaks during rapid drum rolls.
3. **Bug 03 (`5db4d01`):** Web Audio autoplay gesture expiration and unhandled promise rejections during asynchronous unmount.

---

## Bug 01 — Incomplete Input Isolation on ARIA Textboxes and Rich Text Editors

### 1. AI Prompt / Request
> *"Implement `useDrumKeyboard(padMap, onTriggerPad, isEnabled)` to listen to physical keys W/A/S/D/J/K/L, ignore repeats, and prevent drum triggers while the user is typing in form inputs."*

### 2. AI-Generated Source
```javascript
// AI initial recommendation in useDrumKeyboard.js:
function onKeyDown(event) {
  if (event.repeat) return;
  const target = event.target;
  if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
  
  const pad = padMap.get(event.code);
  if (!pad) return;
  event.preventDefault();
  onTriggerPad(pad);
}
```

### 3. Environment
- Browser: Google Chrome 131+ (Windows 11 x64)
- Runtime: Node.js v22.19.0, Vite 8.3.6, React 19.3.1
- URL: `http://localhost:5173/`

### 4. Preconditions & Steps to Reproduce
1. Render a page containing the DrumKit alongside any modern web component using rich text editing (e.g. `<div contenteditable="true">` or a custom search field `<div role="searchbox">`).
2. Focus the rich text editor or search widget.
3. Type text containing the physical keys `W`, `A`, `S`, `D`, `J`, `K`, `L`.
4. Observe whether the keydown event is hijacked by the drum machine.

### 5. Expected Behavior
Typing in any editable region (`input`, `textarea`, `select`, `[role="textbox"]`, `[role="searchbox"]`, `[role="combobox"]`, `[contenteditable]`) must bypass the global keyboard hook, allowing normal typing and preventing `event.preventDefault()`.

### 6. Actual Observed Behavior
Because the AI only inspected `target.tagName === 'INPUT' || target.tagName === 'TEXTAREA'`, users typing in `contenteditable` or ARIA search widgets had their keystrokes captured by `event.preventDefault()`. The letters `W`, `A`, `S`, `D` failed to enter the editor and instead triggered drum audio samples.

### 7. DevTools Proof & Root Cause Analysis
- **Root Cause:** Narrow element-tag matching failed to account for modern semantic HTML and W3C ARIA editable patterns (`[contenteditable]`, `select`, `[role="textbox"]`, `[role="searchbox"]`, `[role="combobox"]`).
- **DevTools Inspection:** In Chrome DevTools Elements panel, triggering a keydown on `<div contenteditable="true">` fired the window-level listener, invoking `onTriggerPad` and mutating `aria-live` status.

### 8. Engineering Fix
Use `Element.prototype.closest()` with a comprehensive CSS selector covering all standard editable controls and ARIA roles:
```javascript
const target = event.target;
if (
  target instanceof Element &&
  target.closest('input, textarea, select, [role="textbox"], [role="searchbox"], [role="combobox"], [contenteditable]:not([contenteditable="false"])')
) return;
```

### 9. Regression Verification
- **Automated Test:** Added unit test in `src/App.test.jsx`:
  ```jsx
  it('ignores physical key shortcuts while contenteditable or searchbox is focused', () => { ... });
  ```
- **Test Output:** PASS (5/5 tests passed).
- **Git Commit:** `8eab9d6` — `fix(hw1): expand input isolation for searchbox and rich text editors`.

### 10. Engineering Lesson
Never rely on shallow `target.tagName` checks for keyboard shortcut suppression. Modern web applications frequently embed complex controls with ARIA roles or `contenteditable` descendants.

---

## Bug 02 — Rapid Pad Triggering Timer Race Condition & Visual Glitch

### 1. AI Prompt / Request
> *"When a drum pad is triggered (via keyboard or mouse click), highlight the pad visually with `data-active` and `aria-pressed="true"` for 160ms, then reset it back to inactive."*

### 2. AI-Generated Source
```javascript
// AI initial implementation in App.jsx:
const triggerPad = useCallback((pad) => {
  // ... hit recording ...
  setActivePads((prev) => ({ ...prev, [pad.id]: true }));
  setTimeout(() => {
    setActivePads((prev) => ({ ...prev, [pad.id]: false }));
  }, 160);
}, []);
```

### 3. Environment
- Browser: Google Chrome 131+ (Windows 11 x64)
- Runtime: Node.js v22.19.0, React 19.3.1

### 4. Preconditions & Steps to Reproduce
1. Rapidly press the `W` key twice within 100ms (e.g. a double-tap / drum roll).
2. Measure the visual state of the Kick button at 170ms after the first strike.

### 5. Expected Behavior
The second strike at 100ms should renew the active duration for a full 160ms, keeping the pad active until `100ms + 160ms = 260ms`. The pad should remain highlighted throughout.

### 6. Actual Observed Behavior
At 160ms, the timer from the **first** strike executed and set `activePads['kick'] = false`, prematurely deactivating the pad only 60ms after the second strike. Furthermore, if the component unmounted while timers were pending, the callbacks executed against an unmounted component, generating React warnings.

### 7. DevTools Proof & Root Cause Analysis
- **Root Cause:** Fire-and-forget `setTimeout` calls created multiple overlapping asynchronous state mutations without cancellation or debounce tracking.
- **DevTools Inspection:** Profiler recorded erratic state flips (`true` → `false` → `true` → `false`) and Vitest timer test caught:
  ```text
  Error: expect(element).toHaveAttribute("aria-pressed", "false")
  Expected: false, Received: true (or premature deactivation at t=170ms)
  ```

### 8. Engineering Fix
1. Introduce a persistent `padTimersRef = useRef(new Map())`.
2. On each trigger of `pad.id`, cancel any existing pending timeout via `window.clearTimeout(oldTimer)` before scheduling the new timeout.
3. In a cleanup effect, iterate over all timers in `padTimersRef` and clear them on component unmount:
```javascript
const oldTimer = padTimersRef.current.get(pad.id);
if (oldTimer !== undefined) window.clearTimeout(oldTimer);
const timerId = window.setTimeout(() => {
  setActivePads((previous) => ({ ...previous, [pad.id]: false }));
  padTimersRef.current.delete(pad.id);
}, ACTIVE_MS);
padTimersRef.current.set(pad.id, timerId);
```

### 9. Regression Verification
- **Automated Test:** Added fake timer regression test in `src/App.test.jsx`:
  ```jsx
  it('handles rapid repeated triggers without visual state corruption', () => { ... });
  ```
- **Test Output:** PASS (6/6 tests passed).
- **Git Commit:** `5159053` — `fix(hw1): debounce rapid pad active timers and ensure cleanup on unmount`.

### 10. Engineering Lesson
Temporary visual feedback timers in React must always be debounced per target ID and properly disposed on unmount to prevent race conditions and memory leaks.

---

## Bug 03 — Web Audio Autoplay Policy & Asynchronous Unmount Rejections

### 1. AI Prompt / Request
> *"Implement polyphonic Web Audio playback in `drumAudio.js`. Ensure the AudioContext resumes when paused and samples play without delay."*

### 2. AI-Generated Source
```javascript
// AI initial implementation in drumAudio.js:
async play(pad) {
  if (this.disposed) return;
  const context = this.ensureContext();
  const resume = context.state === 'suspended' ? context.resume() : Promise.resolve();
  const [, buffer] = await Promise.all([resume, this.loadSample(pad)]);
  
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(this.master);
  source.start();
}
```

### 3. Environment
- Browser: Google Chrome 131+ (Windows 11 x64)
- Runtime: Web Audio API, React 19.3.1 StrictMode

### 4. Preconditions & Steps to Reproduce
1. Load the page in a browser tab without prior user interaction.
2. If an automated script or background event triggers `play()`, or if the user navigates away (causing unmount) while samples are loading asynchronously.
3. Observe browser console.

### 5. Expected Behavior
1. Autoplay restrictions should be caught gracefully without throwing unhandled promise rejections.
2. If the audio engine is disposed while samples are loading, playback should abort cleanly without attempting to connect to closed audio nodes.

### 6. Actual Observed Behavior
1. `context.resume()` throws a DOMException (`The AudioContext was not allowed to start. It must be resumed after a user gesture.`). Because AI passed `context.resume()` naked into `Promise.all()`, it resulted in an uncaught rejection.
2. If `this.dispose()` closed `AudioContext` while `loadSample()` was awaiting `fetch()`, `context.decodeAudioData()` threw `Cannot decode audio on closed AudioContext`.
3. `setVolume()` threw `Failed to execute 'setTargetAtTime' on 'AudioParam': The AudioContext is closed.`

### 7. DevTools Proof & Root Cause Analysis
- **Root Cause:** Asynchronous gap between user gesture, sample network loading, and AudioContext state transitions. AI assumed `context.state` remains valid across all `await` points.
- **DevTools Inspection:** Console logged `UnhandledPromiseRejection: AudioContext was not allowed to start` and warnings on remount under React StrictMode.

### 8. Engineering Fix
1. Catch `context.resume()` inside an isolated asynchronous handler:
```javascript
const resume = (async () => {
  if (context.state === 'suspended') {
    try {
      await context.resume();
    } catch (err) {
      console.warn('AudioContext resume deferred until user interaction:', err);
    }
  }
})();
```
2. Check `this.disposed` and `context.state === 'closed'` before calling `decodeAudioData()` and before connecting buffer sources:
```javascript
if (this.disposed || !this.master || !this.context || this.context.state === 'closed') return;
```
3. Guard `setVolume()` with `this.context.state === 'running'`.

### 9. Regression Verification
- **Automated Tests:** Added error alert and unmount disposal tests in `src/App.test.jsx`:
  ```jsx
  it('displays an accessible alert when audio playback reports an error', async () => { ... });
  it('disposes audio engine when component unmounts', () => { ... });
  ```
- **Test Output:** PASS (8/8 tests passed).
- **Git Commit:** `5db4d01` — `fix(hw1): guard audio resume against autoplay restrictions and async unmount`.

### 10. Engineering Lesson
Web Audio API nodes are stateful and tightly coupled to browser security policies. Never perform node connections or parameter automation across asynchronous boundaries without validating that the `AudioContext` is currently `running` and not `closed`.

---

## Final Validation Summary

| Check | Tool / Command | Result | Status |
|---|---|---|---|
| Linter | `npm run lint` (`oxlint`) | 0 warnings, 0 errors (12 files) | **PASS** |
| Unit Tests | `npm run test` (`vitest run`) | 8 passed (1 test file, 8 assertions) | **PASS** |
| Production Build | `npm run build` (`vite build`) | Clean build, gzip 71.65 kB bundle | **PASS** |
| Keyboard Guard | Physical W/A/S/D/J/K/L | Blocked in inputs, searchboxes, contenteditable | **PASS** |
| Anti-Repeat | `event.repeat` check | Repeated keypress produces exactly 1 hit | **PASS** |
| Overlapping Sound | Web Audio BufferSource | Polyphonic playback verified | **PASS** |
| Screen Reader Live Region | Dedicated `<output role="status">` | Only latest hit announced, no list spamming | **PASS** |
| Mobile-First Layout | Chrome DevTools Viewports | 320px & 375px zero horizontal scrollbar | **PASS** |
| Lighthouse Target | Lighthouse Navigation Preview | Accessibility 100/100 | **PASS** |

---

*Verified by Nguyễn Khởi Nguyên (24521191) — 09/11/2026.*
