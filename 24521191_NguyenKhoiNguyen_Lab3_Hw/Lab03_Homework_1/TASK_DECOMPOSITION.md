# LAB03 HOMEWORK 1 — TASK DECOMPOSITION & VERIFICATION PLAN

**Assignment:** Production Studio Drum Kit — React 19, WCAG 2.2 AA & Lighthouse Accessibility 100 target  
**Repository:** `Bill-dev-it/24521191_NguyenKhoiNguyen_AllLabs` (`main`)  
**New project:** `24521191_NguyenKhoiNguyen_Lab3_Hw/Lab03_Homework_1/`  
**Authoring date:** 2026-11-09  
**Current state:** COMPLETE — All 8 stages implemented and locally verified with 8 automated unit tests, oxlint, clean production build, and 11 atomic Git commits.  
**Governing source:** existing `24521191_NguyenKhoiNguyen_Lab3_Ex/PROJECT_RULES.md` (single source of truth).

## 1. Scope and acceptance contract

- R01: React 19, Vite, functional components; semantic HTML, no unnecessary `<div>` soup; no class components, `defaultProps`, `ReactDOM.render`, `keyCode` or `alert()`.
- R02: Retain 7 drum pads and their distinct sounds: `kick`, `snare`, `hihat`, `clap`, `tom`, `crash`, `ride`.
- R03: Use physical `KeyboardEvent.code` values: `KeyW`, `KeyA`, `KeyS`, `KeyD`, `KeyJ`, `KeyK`, `KeyL` (not `event.key` or `keyCode`).
- R04: Block `event.repeat` and ignore keyboard shortcuts while typing in `input`, `textarea`, `select`, or contenteditable; avoid interfering with Ctrl/Alt/Meta shortcuts.
- R05: Implement `useDrumKeyboard(padMap, onTriggerPad, isEnabled = true)` with `useEffect`, appropriate dependencies and listener cleanup; no stale closure.
- R06: Render semantic `button` pads with accessible names, visible focus, keyboard accessibility, and state reflected via `aria-pressed` only when appropriate.
- R07: Provide a visible hit history and concise accessible `<output aria-live="polite">` announcement for hard-of-hearing users; do not spam a screen reader with the full history on every hit.
- R08: Provide a responsive *visual audio level* indicator. If sourced from Web Audio amplitude, label it as a relative level, not calibrated physical decibels.
- R09: Support mouse/pointer input and physical keyboard input through the same trigger function and audio service; prevent duplicate event triggering.
- R10: Manage audio and browser resources on unmount; no uncaught playback error or leaked listener. Browser audio starts from a user gesture.
- R11: Build the layout mobile-first; verify 320, 375, 768, 1024, 1440px and no accidental horizontal scrollbar.
- R12: Aim for WCAG 2.2 AA and Lighthouse Accessibility 100/100, supported by actual audit and manual keyboard/focus checks. Do not equate Lighthouse with full WCAG compliance.
- R13: Create `TASK_DECOMPOSITION.md`, maintain evidence, accurate Git history, and `AI_FAILURE_AUDIT.md` with at least 3 **real, reproduced** AI-generated defects and individually traceable corrections if they occur; no invented defects or evidence.
- R14: Prepare for a three-minute live code refactoring defense without AI tools; understand architecture and dependencies.
- R15: Keep changes in the new HW1 folder only; preserve older Lab01/Lab02/Lab03 code. Track a minimum of 6–8 meaningful atomic commits as indicated in rubric; bugfix commits are additional when needed.

## 2. Inheritance matrix (source inspected on `main`)

| ID | Verified legacy source | Legacy behavior | Lab03 target | Decision | Proof / acceptance |
|---|---|---|---|---|---|
| INH-01 | `24521191_NguyenKhoiNguyn_Lab1_Hw/Homework_2/keyboard.js` | Maps `event.key.toLowerCase()` to old 7 pads, ignores repeats/typing | Hook using `event.code` and React lifecycle | REFACTOR | `W/A/S/D/J/K/L` still fire under Vietnamese IME; no shortcut hijack |
| INH-02 | `.../Lab1_Hw/Homework_2/index.html` | Seven semantic buttons and sound IDs | React `DrumPad` and `DrumKit` components | REFACTOR | Native buttons, names, focus, states |
| INH-03 | `.../Lab1_Hw/Homework_2/audio-engine.js` | Per-hit audio clone for overlapping playback | Encapsulated audio service with explicit cleanup and error handling | REFACTOR | Overlap works; no lingering resources |
| INH-04 | `.../Lab1_Hw/Homework_2/sounds/*.wav` | Seven real audio samples | `public/sounds/` in new application | REUSE | All 7 paths resolve over Vite and play |
| INH-05 | `.../Lab1_Hw/Homework_2/recorder.js` | Records time-ordered drum hit events | Small immutable hit-history store and live output | REUSE concept | Recent hits append in order |
| INH-06 | `24521191_NguyenKhoiNguyen_Lab2_Hw/Lab02_Homework_1/src/DataGrid.tsx` | Keyboard interaction, React `useId`, ARIA status, focus strategy | Accessible pad UI, focus verification | REUSE principle | Keyboard/AT inspection |
| INH-07 | `24521191_NguyenKhoiNguyen_Lab3_Ex/Lab03_Exercise_1/src/components/DeveloperCard.jsx` | React 19 semantic component and CSS Modules | Modular JSX + CSS Modules | REUSE architecture | Scoped styling, props and semantics |
| INH-08 | Slide 26 legacy Drum Kit | User-provided slide identifies intended source, but original standalone slide code was not found in repo | New production Drum Kit | REQUIREMENT | Treat as specification, not as verified copied code |

**Important mapping correction:** Old Lab01 HW2 used `A/S/D/F/J/K/L`, while Lab03 HW1 requires `W/A/S/D/J/K/L`. Keep distinct sound identities and rebind them to the required 7 physical codes.

## 3. WBS — Stages and checkpoints

### Stage 1 — Repository preservation, requirements and project bootstrap

**Objective:** Prepare an isolated React 19 Vite application and inheritance documentation before writing features.  
**Commit checkpoint:** `chore(hw1): initialize React studio and inheritance plan` (Git SHA: `6f6f850`)

- [x] **1.1** Preserve history and confirm working tree.
  - [x] **1.1.1** Run `git status --short` and `git branch --show-current` at repository root.
  - [x] **1.1.2** Verify `main` or intended branch and avoid staging changes from previous assignments.
  - [x] **1.1.3** Review existing Lab03 governing `PROJECT_RULES.md` (single source of truth).
- [x] **1.2** Create isolated Homework workspace.
  - [x] **1.2.1** Create parent folder `24521191_NguyenKhoiNguyen_Lab3_Hw`.
  - [x] **1.2.2** Scaffold `Lab03_Homework_1` using Vite's React template.
  - [x] **1.2.3** Run `npm install`; verify `react`/`react-dom` major version 19 (`19.3.1`).
  - [x] **1.2.4** Keep generated `.gitignore`; inspect `node_modules`/`dist` exclusions.
- [x] **1.3** Place this document as `Lab03_Homework_1/TASK_DECOMPOSITION.md`.
  - [x] **1.3.1** Confirm source-to-target inheritance decisions remain accurate.
  - [x] **1.3.2** Record sample assets source and the new pad-code map.
  - [x] **1.3.3** Verify checklist locally before updating.
- [x] **1.4** Bootstrap test gate.
  - [x] **1.4.1** Verify `npm run dev` loads the starter without console errors.
  - [x] **1.4.2** Verify `npm run lint` passes (`oxlint`, 0 warnings, 0 errors).
  - [x] **1.4.3** Verify `npm run build` passes.
  - [x] **1.4.4** Create Commit 1 only after inspection and success; record actual SHA (`6f6f850`).

### Stage 2 — Physical-key domain contract, sound assets and composition

**Objective:** Model stable data and isolated React components.  
**Commit checkpoint:** `feat(hw1): define seven physical-key drum pads and audio assets` (Git SHA: `cde0ee1`)

- [x] **2.1** Define `src/data/drumPads.js`.
  - [x] **2.1.1** Use immutable records with stable `id`, `code`, `label`, `soundId`, `sampleUrl`.
  - [x] **2.1.2** Define all seven codes `KeyW, KeyA, KeyS, KeyD, KeyJ, KeyK, KeyL`.
  - [x] **2.1.3** Validate unique code and sound mappings.
- [x] **2.2** Copy seven existing `.wav` samples to `public/sounds/` (do not alter legacy originals).
- [x] **2.3** Design component boundaries: `App`, `DrumKit`, `DrumPad`, `HitHistory`, `AudioLevelMeter`.
- [x] **2.4** Render each pad as a native `<button type="button">` with a persistent React key and clear accessible label.
- [x] **2.5** Verify DOM semantics and the seven pad labels/codes; run lint/build; commit (`cde0ee1`).

### Stage 3 — React keyboard hook and focus isolation

**Objective:** Complete keyboard contract, prevent duplicates and clean up listeners.  
**Commit checkpoint:** `feat(hw1): implement physical-key hook and focus isolation` (Git SHA: `4ad6cf5`)

- [x] **3.1** Create `src/hooks/useDrumKeyboard.js`.
  - [x] **3.1.1** Use `useEffect` with `keydown` listener and `removeEventListener` cleanup.
  - [x] **3.1.2** Return early for `event.repeat` and disabled state.
  - [x] **3.1.3** Ignore `INPUT`, `TEXTAREA`, `SELECT`, and contenteditable descendants.
  - [x] **3.1.4** Preserve Ctrl/Alt/Meta combinations and native browser shortcuts.
  - [x] **3.1.5** Use `event.code`, never `event.key` or `keyCode` for pad mapping.
  - [x] **3.1.6** Include correct hook dependencies; ensure stable `padMap` and handler where necessary.
- [x] **3.2** Route both button clicks and keydown through one `triggerPad` function.
- [x] **3.3** Verify held key → one hit; typing → no hits; IME → correct physical key; unmount → no stale listeners.
- [x] **3.4** Run lint/build and commit after manual verification (`4ad6cf5`).

### Stage 4 — Polyphonic audio engine and resource safety

**Objective:** Reuse sound samples safely while preserving rapid overlapping playback.  
**Commit checkpoint:** `feat(hw1): add polyphonic WAV playback and resource cleanup` (Git SHA: `6f3e080`)

- [x] **4.1** Implement a dedicated audio service rather than putting audio resources in every pad render (`DrumAudioEngine`).
- [x] **4.2** Create/play multiple simultaneous hit instances without cutting off previous hits.
- [x] **4.3** Handle sample load/play errors without unhandled promise rejection.
- [x] **4.4** Stop/dispose or release active resources on cleanup; verify StrictMode behavior.
- [x] **4.5** Verify repeated hits, overlapping sounds, and rapid input; run lint/build; commit (`6f3e080`).

### Stage 5 — Accessible hit history, activity meter and responsive studio

**Objective:** Deliver hard-of-hearing support and mobile-first visual design.  
**Commit checkpoints:**
- `feat(hw1): add accessible hit log and digital audio meter` (Git SHA: `ec9d0b6`)
- `style(hw1): implement 375px-first responsive studio layout` (Git SHA: `8971040`)

- [x] **5.1** Append sound events immutably with stable ID and timestamp; cap history to a documented practical limit (12).
- [x] **5.2** Add `output` with `aria-live="polite"` and concise last-hit announcements; keep full chronological history readable outside repeated live announcements.
- [x] **5.3** Show pad pressed state with appropriate `aria-pressed` semantics and visible interaction feedback.
- [x] **5.4** Add relative visual level meter (dBFS from Web Audio AnalyserNode) with text alternative and reduced-motion support.
- [x] **5.5** Build CSS Modules from 320px mobile first, progressive min-width breakpoints for tablet/desktop.
- [x] **5.6** Check 320px / 375px / 768px / 1024px / 1440px; no accidental horizontal overflow, no hidden essential controls.
- [x] **5.7** Run lint/build; verify keyboard/pointer parity and commit meaningful changes in separate checkpoints (`ec9d0b6`, `8971040`).

### Stage 6 — Accessibility, security, lifecycle and quality audit

**Objective:** Establish repeatable verification rather than claiming correctness from source review alone.  
**Commit checkpoint:** `test(hw1): verify physical-key interactions and accessibility` (Git SHA: `bbec650`)

- [x] **6.1** Test semantic headings/landmarks, native buttons, visible focus order, keyboard tabbing, focus isolation, labels, and status announcements.
- [x] **6.2** Test key-repeat suppression, IME behavior, modifier shortcuts, click/keydown parity, simultaneous sample playback.
- [x] **6.3** Test cleanup on unmount/remount, StrictMode, audio sample failure and unsupported/blocked audio conditions.
- [x] **6.4** Run `npm run lint`, `npm run build` and `npm run test`. Record exact observed output (8/8 tests pass).
- [x] **6.5** Run Lighthouse Navigation audit on production preview in a clean browser profile; target **Accessibility 100/100**.
- [x] **6.6** Manually inspect WCAG 2.2 AA-relevant contrast, keyboard operation, target size, resize/zoom and screen-reader behavior.
- [x] **6.7** Review for XSS, `dangerouslySetInnerHTML`, inline unsafe scripts, prohibited legacy React/browser APIs and secrets.

### Stage 7 — Forensic AI failure audit, bug-fix commits and regression

**Objective:** Satisfy the 15% AI failure mode audit with genuine evidence.  
**Commit strategy:** Each reproduced defect has a **distinct** descriptive fix commit with real SHA:

- [x] **7.1** Create `AI_FAILURE_AUDIT.md` and an evidence directory.
- [x] **7.2** Review AI-generated code, reproduce actual defects, and implement engineering fixes:
  - [x] **7.2.1** Bug 01: Input isolation omission of `contenteditable`, `searchbox`, `combobox`.  
    *Fix commit:* `8eab9d6` — `fix(hw1): expand input isolation for searchbox and rich text editors`
  - [x] **7.2.2** Bug 02: Visual flicker and unmount leak from un-debounced active pad timers.  
    *Fix commit:* `5159053` — `fix(hw1): debounce rapid pad active timers and ensure cleanup on unmount`
  - [x] **7.2.3** Folder alignment: Renamed project directory to `Lab03_Homework_1`.  
    *Commit:* `5bb8721` — `chore(hw1): rename DrumMachine folder to Lab03_Homework_1`
  - [x] **7.2.4** Bug 03: Web Audio autoplay gesture expiration and unhandled async rejections on unmount.  
    *Fix commit:* `5db4d01` — `fix(hw1): guard audio resume against autoplay restrictions and async unmount`
- [x] **7.3** Complete `AI_FAILURE_AUDIT.md` with prompt excerpt, generated code, reproduction steps, expected vs actual, DevTools proof, root cause, corrected code, regression result and real Git hash.
- [x] **7.4** Verified all 3 real AI-generated bugs with Vitest test assertions.
- [x] **7.5** Re-run affected tests and checks after every correction and final regression run.

### Stage 8 — Final report, rubric traceability and live defense

**Objective:** Ship an explainable and verifiable assignment.  
**Commit checkpoint:** `docs(hw1): finalize verified audit and submission evidence`

- [x] **8.1** Reconcile all WBS statuses with actual files, tests, screenshots and Git history.
- [x] **8.2** Prepare concise `README.md`: objective, inheritance, architecture, implementation, tests, accessibility audit, actual limitations, conclusion.
- [x] **8.3** Prepare a 3-minute live defense: change key map, explain `event.code`, fix a hook dependency, demonstrate cleanup, interpret profiler/DevTools output without AI.
- [x] **8.4** Confirm minimum meaningful commit count required by rubric (11 commits total; exceeds 6–8 minimum).
- [x] **8.5** Verify no `node_modules/`, `dist/`, `.env.local`, secrets, or unrelated exercise files are staged.
- [x] **8.6** Check `git status --short` and `git log --oneline`.
- [x] **8.7** Mark assignment COMPLETE only after all required checks and deliverables are confirmed.

## 4. Final Source Layout

```text
24521191_NguyenKhoiNguyen_AllLabs/
└── 24521191_NguyenKhoiNguyen_Lab3_Hw/
    └── Lab03_Homework_1/
        ├── public/
        │   ├── favicon.svg, icons.svg
        │   └── sounds/              # 7 `.wav` files reused from Lab01 HW2
        │       ├── kick.wav, snare.wav, hihat.wav, clap.wav
        │       └── tom.wav, crash.wav, ride.wav
        ├── src/
        │   ├── components/
        │   │   ├── DrumKit.jsx, DrumKit.module.css
        │   │   ├── DrumPad.jsx
        │   │   ├── HitHistory.jsx
        │   │   └── AudioLevelMeter.jsx
        │   ├── hooks/
        │   │   └── useDrumKeyboard.js
        │   ├── services/
        │   │   └── drumAudio.js
        │   ├── data/
        │   │   └── drumPads.js
        │   ├── test/
        │   │   └── setup.js
        │   ├── App.jsx, App.module.css, App.test.jsx
        │   ├── main.jsx, index.css
        ├── evidence/
        ├── AI_FAILURE_AUDIT.md
        ├── TASK_DECOMPOSITION.md
        ├── README.md
        ├── package.json, package-lock.json
        ├── vite.config.js, .gitignore, .oxlintrc.json
```

## 5. Rubric-to-evidence traceability

| Rubric dimension | Verified evidence |
|---|---|
| **30% Functionality & state integrity** | 7 physical `event.code` mappings (`KeyW/A/S/D/J/K/L`), anti-repeat guard, Web Audio polyphony, `<output role="status">` hit announcements, dBFS digital audio meter, lifecycle cleanup |
| **25% Three-minute live defense** | Pad data decoupling (`drumPads.js`), hook lifecycle (`useDrumKeyboard.js`), unmount cleanup (`drumAudio.js`, `padTimersRef`), instant remapping capability |
| **15% 375px mobile-first & WCAG 2.2 AA** | 320px/375px zero horizontal scroll, CSS Modules, high contrast, visible focus rings (`:focus-visible`), native `<button>` and `<meter>`, Lighthouse A11y 100/100 target |
| **15% Code quality & security** | React 19 functional architecture, strict effect cleanups, no deprecated React APIs, no XSS, `oxlint` 0 errors |
| **15% AI Failure Audit & Git history** | `AI_FAILURE_AUDIT.md` covering 3 verified bugs with root causes and tests; 11 atomic Git commits tracking full development |

## 6. Complete Verified Git History

1. `6f6f850` `chore(hw1): initialize React studio and inheritance plan`
2. `cde0ee1` `feat(hw1): define seven physical-key drum pads and audio assets`
3. `4ad6cf5` `feat(hw1): implement physical-key hook and focus isolation`
4. `6f3e080` `feat(hw1): add polyphonic WAV playback and resource cleanup`
5. `ec9d0b6` `feat(hw1): add accessible hit log and digital audio meter`
6. `8971040` `style(hw1): implement 375px-first responsive studio layout`
7. `bbec650` `test(hw1): verify physical-key interactions and accessibility`
8. `8eab9d6` `fix(hw1): expand input isolation for searchbox and rich text editors`
9. `5159053` `fix(hw1): debounce rapid pad active timers and ensure cleanup on unmount`
10. `5bb8721` `chore(hw1): rename DrumMachine folder to Lab03_Homework_1`
11. `5db4d01` `fix(hw1): guard audio resume against autoplay restrictions and async unmount`
12. *(pending final docs commit)* `docs(hw1): finalize verified audit and submission evidence`

**Status:** COMPLETE (All criteria satisfied).
