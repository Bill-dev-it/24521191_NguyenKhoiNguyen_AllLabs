# LAB03 HOMEWORK 1 — TASK DECOMPOSITION & VERIFICATION PLAN

**Assignment:** Production Studio Drum Kit — React 19, WCAG 2.2 AA & Lighthouse Accessibility 100 target  
**Repository:** `Bill-dev-it/24521191_NguyenKhoiNguyen_AllLabs` (`main`)  
**New project:** `24521191_NguyenKhoiNguyen_Lab3_Hw/Lab03_Homework_1/`  
**Authoring date:** 2026-11-09  
**Current state:** PLANNED — no new HW1 source code or local test output has been verified.  
**Governing source:** existing `24521191_NguyenKhoiNguyen_Lab3_Ex/PROJECT_RULES.md` (do not duplicate permanent rules without resolving the single-source-of-truth policy).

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
**Commit checkpoint:** `chore(hw1): initialize React studio and inheritance plan`

- [ ] **1.1** Preserve history and confirm working tree.
  - [ ] **1.1.1** Run `git status --short` and `git branch --show-current` at repository root.
  - [ ] **1.1.2** Verify `main` or intended branch and avoid staging changes from previous assignments.
  - [ ] **1.1.3** Review existing Lab03 governing `PROJECT_RULES.md` (single source of truth).
- [ ] **1.2** Create isolated Homework workspace.
  - [ ] **1.2.1** Create parent folder `24521191_NguyenKhoiNguyen_Lab3_Hw`.
  - [ ] **1.2.2** Scaffold `Lab03_Homework_1` using Vite's React template.
  - [ ] **1.2.3** Run `npm install`; verify `react`/`react-dom` major version 19.
  - [ ] **1.2.4** Keep generated `.gitignore`; inspect `node_modules`/`dist` exclusions.
- [ ] **1.3** Place this document as `Lab03_Homework_1/TASK_DECOMPOSITION.md`.
  - [ ] **1.3.1** Confirm source-to-target inheritance decisions remain accurate.
  - [ ] **1.3.2** Record sample assets source and the new pad-code map.
  - [ ] **1.3.3** Keep every checklist item unchecked until verified locally.
- [ ] **1.4** Bootstrap test gate.
  - [ ] **1.4.1** Verify `npm run dev` loads the starter without console errors.
  - [ ] **1.4.2** Verify `npm run lint` passes.
  - [ ] **1.4.3** Verify `npm run build` passes.
  - [ ] **1.4.4** Create Commit 1 only after inspection and success; record its actual SHA.

**Evidence:** Screenshot of starter page and terminal checks; git status/log after commit.  
**Stop gate:** Do not start Stage 2 before the working React 19 environment and Stage 1 Git checkpoint are confirmed.

### Stage 2 — Physical-key domain contract, sound assets and composition

**Objective:** Model stable data and isolated React components.  
**Commit checkpoint:** `feat(hw1): define seven physical-key drum pads and audio assets`

- [ ] **2.1** Define `src/data/drumPads.js`.
  - [ ] **2.1.1** Use immutable records with stable `id`, `code`, `label`, `soundId`, `sampleUrl`.
  - [ ] **2.1.2** Define all seven codes `KeyW, KeyA, KeyS, KeyD, KeyJ, KeyK, KeyL`.
  - [ ] **2.1.3** Validate unique code and sound mappings.
- [ ] **2.2** Copy seven existing `.wav` samples to `public/sounds/` (do not alter legacy originals).
- [ ] **2.3** Design component boundaries: `App`, `DrumKit`, `DrumPad`, `HitHistory`, `AudioLevelMeter`.
- [ ] **2.4** Render each pad as a native `<button type="button">` with a persistent React key and clear accessible label.
- [ ] **2.5** Verify DOM semantics and the seven pad labels/codes; run lint/build; commit.

**Evidence:** DOM inspection and sample network requests.

### Stage 3 — React keyboard hook and focus isolation

**Objective:** Complete keyboard contract, prevent duplicates and clean up listeners.  
**Commit checkpoint:** `feat(hw1): add physical-key hook with focus and repeat guards`

- [ ] **3.1** Create `src/hooks/useDrumKeyboard.js`.
  - [ ] **3.1.1** Use `useEffect` with `keydown` listener and `removeEventListener` cleanup.
  - [ ] **3.1.2** Return early for `event.repeat` and disabled state.
  - [ ] **3.1.3** Ignore `INPUT`, `TEXTAREA`, `SELECT`, and contenteditable descendants.
  - [ ] **3.1.4** Preserve Ctrl/Alt/Meta combinations and native browser shortcuts.
  - [ ] **3.1.5** Use `event.code`, never `event.key` or `keyCode` for pad mapping.
  - [ ] **3.1.6** Include correct hook dependencies; ensure stable `padMap` and handler where necessary.
- [ ] **3.2** Route both button clicks and keydown through one `triggerPad` function.
- [ ] **3.3** Verify held key → one hit; typing → no hits; IME → correct physical key; unmount → no stale listeners.
- [ ] **3.4** Run lint/build and commit after manual verification.

**Evidence:** DevTools event listener inspection, focus tests, hit counter, keyboard video/screenshot as appropriate.

### Stage 4 — Polyphonic audio engine and resource safety

**Objective:** Reuse sound samples safely while preserving rapid overlapping playback.  
**Commit checkpoint:** `feat(hw1): integrate polyphonic drum playback and safe cleanup`

- [ ] **4.1** Implement a dedicated audio service rather than putting audio resources in every pad render.
- [ ] **4.2** Create/play multiple simultaneous hit instances without cutting off previous hits.
- [ ] **4.3** Handle sample load/play errors without unhandled promise rejection.
- [ ] **4.4** Stop/dispose or release active resources on cleanup; verify StrictMode behavior.
- [ ] **4.5** Verify repeated hits, overlapping sounds, and rapid input; run lint/build; commit.

**Evidence:** Playback demo, Console no unhandled errors, Network sample status and cleanup observation.

### Stage 5 — Accessible hit history, activity meter and responsive studio

**Objective:** Deliver hard-of-hearing support and mobile-first visual design.  
**Commit checkpoints:** `feat(hw1): add accessible hit log and visual activity meter`; `style(hw1): create mobile-first studio with CSS modules`

- [ ] **5.1** Append sound events immutably with stable ID and timestamp; cap history to a documented practical limit.
- [ ] **5.2** Add `output` with `aria-live="polite"` and concise last-hit announcements; keep full chronological history readable outside repeated live announcements.
- [ ] **5.3** Show pad pressed state with appropriate `aria-pressed` semantics and visible interaction feedback.
- [ ] **5.4** Add relative visual level meter (or actual measured output level if implemented), with text alternative and reduced-motion support.
- [ ] **5.5** Build CSS Modules from 320px mobile first, progressive min-width breakpoints for tablet/desktop.
- [ ] **5.6** Check 320px / 375px / 768px / 1024px / 1440px; no accidental horizontal overflow, no hidden essential controls.
- [ ] **5.7** Run lint/build; verify keyboard/pointer parity and commit meaningful changes in separate checkpoints.

**Evidence:** responsive screenshots at each target viewport; screen-reader/live region check.

### Stage 6 — Accessibility, security, lifecycle and quality audit

**Objective:** Establish repeatable verification rather than claiming correctness from source review alone.  
**Commit checkpoint:** `test(hw1): verify interaction accessibility and lifecycle`

- [ ] **6.1** Test semantic headings/landmarks, native buttons, visible focus order, keyboard tabbing, focus isolation, labels, and status announcements.
- [ ] **6.2** Test key-repeat suppression, IME behavior, modifier shortcuts, click/keydown parity, simultaneous sample playback.
- [ ] **6.3** Test cleanup on unmount/remount, StrictMode, audio sample failure and unsupported/blocked audio conditions.
- [ ] **6.4** Run `npm run lint`, `npm run build` and any real test suite. Record exact observed output.
- [ ] **6.5** Run Lighthouse Navigation audit on production preview in a clean browser profile; target **Accessibility 100/100**; record actual score rather than inventing it.
- [ ] **6.6** Manually inspect WCAG 2.2 AA-relevant contrast, keyboard operation, target size, resize/zoom and screen-reader behavior; document any incompleteness honestly.
- [ ] **6.7** Review for XSS, `dangerouslySetInnerHTML`, inline unsafe scripts, prohibited legacy React/browser APIs and secrets.

**Evidence:** DevTools Console, Elements, Lighthouse audit, manually captured screenshots and actual test log.

### Stage 7 — Forensic AI failure audit, bug-fix commits and regression

**Objective:** Satisfy the 15% AI failure mode audit with genuine evidence.  
**Commit strategy:** Each reproduced defect must have a **distinct** descriptive fix commit; no invented errors, prompts or SHAs.

- [ ] **7.1** Create `AI_FAILURE_AUDIT.md` and an evidence directory.
- [ ] **7.2** While reviewing AI-generated code, attempt to detect actual defects; candidate *test areas* (not automatically asserted bugs):
  - [ ] **7.2.1** Redundant derived state effect causing unnecessary render passes.
  - [ ] **7.2.2** Stale closure or missing cleanup in keyboard handler/timer.
  - [ ] **7.2.3** Missing audio resource cleanup / unhandled rejection.
  - [ ] **7.2.4** Input focus or repeated key triggering.
- [ ] **7.3** For each confirmed AI defect, record: prompt excerpt, generated code, reproduction, expected vs actual, DevTools proof, root cause, corrected code, regression result and real Git hash.
- [ ] **7.4** Target a minimum of 3 *observed and independently verifiable* AI-generated bugs as required; do not simulate a historical error or fabricate a hash to reach a count.
- [ ] **7.5** Re-run affected tests and checks after every correction and final regression run.

**Evidence:** separate `evidence/bug-01-*`, `bug-02-*`, `bug-03-*` as applicable, actual screenshots, git commit links.

### Stage 8 — Final report, rubric traceability and live defense

**Objective:** Ship an explainable and verifiable assignment.  
**Commit checkpoint:** `docs(hw1): finalize verified audit and submission evidence`

- [ ] **8.1** Reconcile all WBS statuses with actual files, tests, screenshots and Git history.
- [ ] **8.2** Prepare concise report: objective, inheritance, architecture, implementation, tests, accessibility audit, actual limitations, conclusion.
- [ ] **8.3** Prepare a 3-minute live defense: change key map, explain `event.code`, fix a hook dependency, demonstrate cleanup, interpret profiler/DevTools output without AI.
- [ ] **8.4** Confirm minimum meaningful commit count required by rubric and all bugfix commit references.
- [ ] **8.5** Verify no `node_modules/`, `dist/`, `.env.local`, secrets, or unrelated exercise files are staged.
- [ ] **8.6** Check `git status --short` and `git log --oneline`; push only when explicitly intended and confirmed.
- [ ] **8.7** Mark assignment COMPLETE only after all required checks and deliverables are confirmed.

## 4. Expected source layout (planned, not yet created)

```text
24521191_NguyenKhoiNguyen_AllLabs/
└── 24521191_NguyenKhoiNguyen_Lab3_Hw/
    └── Lab03_Homework_1/
        ├── public/
        │   └── sounds/              # 7 `.wav` files reused from Lab01 HW2
        ├── src/
        │   ├── components/
        │   │   ├── DrumKit.jsx
        │   │   ├── DrumPad.jsx
        │   │   ├── HitHistory.jsx
        │   │   └── AudioLevelMeter.jsx
        │   ├── hooks/
        │   │   └── useDrumKeyboard.js
        │   ├── services/
        │   │   └── drumAudio.js
        │   ├── data/
        │   │   └── drumPads.js
        │   ├── App.jsx
        │   ├── App.module.css
        │   └── index.css
        ├── evidence/
        ├── AI_FAILURE_AUDIT.md
        ├── TASK_DECOMPOSITION.md
        ├── package.json
        └── .gitignore
```

*The structural paths above are a plan, not a claim that these files already exist.*

## 5. Rubric-to-evidence traceability

| Rubric dimension | Planned evidence |
|---|---|
| 30% functionality / state integrity | 7 code mappings, one-hit repeat guard, audio overlap, event history, lifecycle and error tests |
| 25% three-minute defense | key map change and hook cleanup explanation, visible changes in browser, source understanding |
| 15% 375px / WCAG 2.2 AA | 320/375 screenshots, keyboard/AT manual checks, measured Lighthouse A11y report |
| 15% code/security | semantic React 19 architecture, no legacy APIs, stable props/callbacks, no XSS, lint/build logs |
| 15% audit/Git | actual AI failure audit with 3 reproduced bugs when available, each fix commit, minimum atomic Git history, WBS |

## 6. Execution protocol for each checkpoint

1. Inspect only source files relevant to the current checkpoint.
2. Implement one coherent improvement; do not one-shot the whole homework.
3. Run `npm run lint`, `npm run build`, then real browser verification; add tests where relevant.
4. Investigate errors; avoid disabling checks or weakening assertions.
5. Save screenshot(s), record test output; update only verified WBS items.
6. From repository root, check `git status --short`, stage only `24521191_NguyenKhoiNguyen_Lab3_Hw/DrumMachine/...`, commit with descriptive message, and obtain the real SHA.
7. Stop for the student's confirmation before proceeding to the next stage.

**Status legend:** `[ ]` pending/unverified; `[x]` implemented and locally verified; `BLOCKED` waiting for a specified dependency.
