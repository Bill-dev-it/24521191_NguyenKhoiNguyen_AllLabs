# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 1.1

> **Project:** `24521191_NguyenKhoiNguyen_Lab5_Ex/Lab05_Exercise_1_1`  
> **Unit:** Exercise 1.1 — 60fps Vertical Reels & IntersectionObserver  
> **Sprint:** Sprint 2 — *Handcam POV 60fps Reels & Atomic Petition Counter*  
> **Source:** *Lab 5 Web.pdf*, pages 10, 12, and 23; project governance on pages 3, 6, and 18.  
> **Status:** IN PROGRESS — media playback observed, remaining checks and documentation commits pending.

## 1. Mandatory 4-stage contract-first loop

```mermaid
flowchart LR
  A["1 CONTRACT\nReelClip schema, playback & a11y lifecycle"] --> B["2 FAIL TEST\nMissing-media regression and observer behavior"]
  B --> C["3 IMPLEMENT\nReelCard, ReelsFeed & scroll snap"]
  C --> D["4 REFACTOR\nCleanup, motion, responsive & verification"]
```

| Stage | Required activity | Recorded state |
|---|---|---|
| **[1] CONTRACT** | Define stable `_id`, title, player, videoUrl, video events, threshold `0.75`, accessible controls, cleanup, CSS viewport sizing | Contract documented; source-level confirmation can be completed in code review |
| **[2] FAIL TEST** | Document a failing media/observer check before fix, ideally also an automated observer test | **Observed:** initial files were missing (`Get-ChildItem public/videos` empty), application displayed media error; automated red-first observer test **not evidenced** |
| **[3] IMPLEMENT** | Add local H.264 media, video element, guarded `.play().catch`, offscreen `.pause()`, snap container and reusable ReelCard | Playback and UI visible in screenshots; source implementation previously supplied |
| **[4] REFACTOR** | Guarantee disconnect on unmount, correct resize/scroll behavior, keyboard navigation, reduced motion, no stale listeners | **Pending** comprehensive browser verification |

### 1.1 Contract table

| Contract | Inputs | Outputs / behavior | Negative / edge case |
|---|---|---|---|
| `ReelClip` | `_id`, `title`, `player`, `videoUrl`, `fpsTarget` | Immutable metadata for one reel | Missing/non-playable media displays error, never infinite retry |
| `ReelCard` | `clip`, `viewportRef` | Video + Play/Pause + Mute/Unmute + status | Browser rejects autoplay; controls remain operable |
| Observer | Card visibility, threshold `0.75`, scroll root | One visible reel is eligible for autoplay, others paused | Quick scroll/unmount must not leave previous clip playing |
| Playback | HTMLMediaElement promise and `onPlay`/`onPause` | UI text/ARIA reflects actual paused state | No autoplay promise rejection left unhandled |
| Accessibility | Semantic button, labels, `aria-pressed`, status | Keyboard and assistive technology operation | Reduced motion disables continuous ticker and surprise autoplay |
| CSS | `100dvh`, scroll snap, cover, gradient | Stable full-height mobile feed | Avoid horizontal overflow or text/clipped controls |

## 2. Inheritance and scope management

| Source | Item | Decision | Why |
|---|---|---|---|
| Lab04 Exercise 1.3 | React Router v7, Context Form, People Directory | PRESERVE | Regression compatibility |
| Lab05 Exercise 0.1 | `appReducer`, split State/Dispatch Context | REUSE | Stable action dispatch and theme handling |
| Lab05 Exercise 0.2 | EvidenceGrid, EvidenceShell, tag filter/pagination | EXTEND | Reels becomes alternate view; Evidence remains intact |
| Lab05 Exercise 1.1 | `REELS_CLIPS`, `ReelCard`, `ReelsFeed`, `reels.css` | NEW | Viewport playback with 0.75 observer threshold |
| Lab05 Exercise 1.2 | Express/Mongoose atomic endorsement API | **NOT THIS EXERCISE** | Reserved for backend stage and Sprint 2 integration |

## 3. Milestone breakdown

### M0 — Project baseline and media inventory

| ID | Task | Prerequisite | Deliverable | Acceptance | Status |
|---|---|---|---|---|---|
| EX1.1-M0.1 | Copy Exercise 0.2 source/config, excluding `node_modules` and `dist` | Exercise 0.2 | React/Vite app and dependencies | Existing `/evidence`, `/people`, `/validation` continue to work | 🟨 Reported, recheck |
| EX1.1-M0.2 | Create independent Exercise 1.1 workspace | M0.1 | `Lab05_Exercise_1_1/` | No changes to previous Exercise sources | 🟨 Reported |
| EX1.1-M0.3 | Enumerate and place playable media | M0.1 | `public/videos/demo-01.mp4` etc. | All referenced URLs resolve as playable media | ✅ Playback observed after fix |
| EX1.1-M0.4 | Record baseline test/lint/build from copied project | M0.1 | Terminal capture | No regression from Exercise 0.2 | ⬜ Pending Exercise 1.1 run evidence |

### M1 — Reels contract and lifecycle logic

| ID | Task | Prerequisite | Deliverable | Acceptance | Status |
|---|---|---|---|---|---|
| EX1.1-M1.1 | Define 3 stable sample clip objects and paths | M0.3 | `src/data/reelsClips.js` | Stable `_id`, player label, `videoUrl` | ✅ Visible clip metadata; source inspection pending |
| EX1.1-M1.2 | Create semantic ReelCard with controlled video ref | M1.1 | `src/components/lab5/ReelCard.jsx` | React component renders playable `<video playsInline>` | ✅ Playback observed |
| EX1.1-M1.3 | Observe card with IntersectionObserver 0.75 | M1.2 | Observer effect | Visible card eligible to play; offscreen card pauses | 🟨 Snapshot corroborates, full scroll matrix pending |
| EX1.1-M1.4 | Cleanup observer and pause media on unmount | M1.3 | Cleanup effect | `disconnect()` and `.pause()` occur; no late updates | ⬜ Pending instrumentation |
| EX1.1-M1.5 | Recover from blocked/missing media | M1.2 | UI status and guarded play | Error is visible and retry is possible when fixed | ✅ Initial failure and corrected playback observed |

### M2 — Full-height mobile-first Reels UI

| ID | Task | Prerequisite | Deliverable | Acceptance | Status |
|---|---|---|---|---|---|
| EX1.1-M2.1 | Implement vertical ReelsFeed using `viewportRef` | M1.2 | `ReelsFeed.jsx` | Maps `_id` to ReelCard; controlled scroll root | ✅ Screenshot displays active feed |
| EX1.1-M2.2 | Use scroll-snap and 100dvh | M2.1 | `src/reels.css` | Scroll snaps a whole reel with cover video | 🟨 Visually consistent; cross-viewport test pending |
| EX1.1-M2.3 | Implement pure CSS ticker and gradient overlay | M2.1 | `src/reels.css` | Readable captions and no deprecated ticker dependencies | ✅ Screenshot displays overlay |
| EX1.1-M2.4 | Play/Pause and Mute/Unmute native buttons | M1.3 | `ReelCard.jsx` | Buttons keyboard-operable and state-synchronized | 🟨 Pause state observed; keyboard test pending |
| EX1.1-M2.5 | Respect `prefers-reduced-motion` | M2.3 | CSS and playback policy | No marquee animation / unwanted autoplay when reduced motion enabled | ⬜ Pending runtime check |
| EX1.1-M2.6 | Preserve Evidence tab without new state duplication | M2.1 | `EvidenceGrid.jsx` integration | Filter/pagination behavior remains correct | ⬜ Pending current Exercise regression capture |

### M3 — Contract-first failure tracking and tests

| ID | Task | Deliverable | Acceptance | Status |
|---|---|---|---|---|
| EX1.1-M3.1 | Record observed missing-media defect | `AI_FAILURE_AUDIT.md` | Actual failure, detection, fix and evidence | ✅ Described; fix hash pending |
| EX1.1-M3.2 | Add or document observer transition tests | `tests/` or manual DevTools matrix | 1 active reel under switching/quick scrolling | 🟨 Single snapshot observed |
| EX1.1-M3.3 | Confirm zero stale observer on unmount | DevTools/instrumentation | Observer disconnected, media paused | ⬜ Pending |
| EX1.1-M3.4 | Test play promise rejection and media errors | Browser media controls | No uncaught runtime exception | ⬜ Pending negative-case recording |

### M4 — Browser accessibility and performance verification

| ID | Task | Method | Acceptance | Status |
|---|---|---|---|---|
| EX1.1-M4.1 | Check three media states by Console | `document.querySelectorAll('.reel-video')` | Exactly 1 unpaused for active reel | ✅ One observed snapshot |
| EX1.1-M4.2 | Scroll 1→2→3→1; inspect `.paused` each time | Browser + DevTools | Offscreen reels always paused | ⬜ Pending series |
| EX1.1-M4.3 | Verify 375×812 responsive behavior | Chrome device toolbar | Reel and controls fit; no horizontal overflow | 🟨 Mobile screenshot observed; overflow not measured |
| EX1.1-M4.4 | Test keyboard, focus ring and ARIA | Keyboard + Accessibility pane | Play/Pause, Mute/Unmute operable with visible focus | ⬜ Pending |
| EX1.1-M4.5 | Test reduced-motion preference | Chrome Rendering emulation | No animated ticker; no surprise autoplay | ⬜ Pending |
| EX1.1-M4.6 | Measure performance (not claim from label) | Chrome Performance/video metadata | Report actual fps/dropped frames/limitations | ⬜ Pending |
| EX1.1-M4.7 | Re-run test, lint and production build | CLI | All commands exit 0 | ⬜ Pending current-run evidence |

### M5 — Governance, documentation and Git

| ID | Task | Deliverable | Acceptance | Status |
|---|---|---|---|---|
| EX1.1-M5.1 | Document architecture and reproducible evidence | README, PROJECT_STRUCTURE, WBS | Accurate paths and status | ✅ Draft generated; review on machine pending |
| EX1.1-M5.2 | Add authentic AI failure audit | AI_FAILURE_AUDIT.md | Missing asset incident only as observed, others as risks | ✅ Draft generated; fix commit hash pending |
| EX1.1-M5.3 | Link Sprint 2 integration plan | `../SPRINT_2_REQUIREMENTS.md` | Future backend work not falsely marked completed | ✅ Link added |
| EX1.1-M5.4 | Create scoped atomic Git commits | Git log | Functions, media fix, documentation separated | ⬜ Pending |

## 4. Manual verification procedures

1. **Media URL**: open `http://localhost:5173/videos/demo-01.mp4`; if wrong content, inspect `public/videos` before blaming React.
2. **Playback at snapshot**: open Console and run:

   ```js
   [...document.querySelectorAll('.reel-video')].map((v,i) => ({
     reel: i+1, paused:v.paused, currentTime:v.currentTime,
     readyState:v.readyState, error:v.error?.code ?? null
   }))
   ```

3. **Scroll continuity**: record at reel 1, then 2, then 3, then 1 again; verify only the visibly dominant reel has `paused === false` after each settled transition. Capture screenshots.
4. **Cleanup**: switch to Evidence tab (unmounting ReelsFeed) and check that audio/video has stopped; optionally instrument `IntersectionObserver.prototype.disconnect` in an isolated browser test. Do not equate passing build with cleanup verification.
5. **Access**: Tab through buttons, press Space/Enter; inspect `aria-pressed`, labels, focus contrast, mute status, `prefers-reduced-motion`.
6. **Performance**: use Chrome Performance and inspect video playback quality stats; label media asset's encoded FPS separately from browser rendering FPS.

## 5. Evidence register

| ID | Evidence artifact | What it proves | What it does not prove |
|---|---|---|---|
| EV-01 | `evidence/reel-playback-desktop.webp` | User saw a playing sample reel and control overlay | Full autoplay lifecycle or sustained 60 FPS |
| EV-02 | `evidence/mobile-reels-state.webp` | Reel 1 `paused:false`, Reel 2/3 `paused:true` at a 375px DevTools snapshot | Stress behavior after each scroll or zero observer leaks |
| EV-03 | Missing file + error screenshots (save if available) | Initial missing-media problem | Any code fault beyond missing referenced file |
| EV-04 | Future test/lint/build screenshot | Build correctness | Browser a11y or performance guarantees |

## 6. Git plan (perform only after verifying paths)

1. `chore(lab05-ex1.1): inherit verified dashboard baseline` (if baseline files untracked)
2. `feat(lab05-ex1.1): implement intersection-observed reel playback`
3. `feat(lab05-ex1.1): implement vertical scroll-snap reels interface`
4. `fix(lab05-ex1.1): include missing playable demo video assets`
5. `docs(lab05-ex1.1): document reels verification and AI failure audit`

**Important:** A commit is not evidence of when an earlier test was run; do not create fake chronological claims. Use `git status --short`, stage exact paths, `git diff --cached --check`, inspect staged diff, then commit. The backend endorsement API belongs in Exercise 1.2.

## Evidence classification and source boundaries

- **Lab specification:** `Lab 5 Web.pdf` (user-provided slide deck), especially PDF pages 3, 6, 9–12, 15–18, and 22–26.
- **Observed in the user's current screenshots (2026-12-04):** Reel 1 is playing (`paused: false`), Reels 2 and 3 are paused; an earlier screenshot showed a playing Reel and working Pause/Unmute controls on desktop. An initial screenshot showed missing video files and browser media errors, subsequently corrected by supplying playable MP4 assets.
- **User-reported, earlier checkpoints:** Exercise 0.2: `14/14` tests passed; ESLint passed; Vite build transformed `48` modules; filter TanVuu showed 6 of 7 records on page 1 of 2. Those findings belong to the **inherited baseline**, not to unexecuted Exercise 1.1-specific tests.
- **Pending:** Full viewport transition matrix, reduced-motion testing, cleanup under unmount, measured rendering FPS, CLS, complete WCAG audit, and final Git hashes. Never describe these as verified until evidence is collected.
- **Data integrity:** Player names, video labels and telemetry are lab demonstration metadata. Gameplay frames or labels alone are not proof of any esports allegations or verified 60fps measurements.
