# AI Failure Audit — Lab05 Exercise 1.1

**Student/project:** Nguyen Khoi Nguyen (24521191) — `Lab05_Exercise_1_1`  
**Scope:** 60fps Vertical Reels & IntersectionObserver  
**Evidence:** user's VS Code and Chrome screenshots from 2026-12-04, guidance and Lab05 slide PDF.  
**Integrity rule:** Only actually encountered incidents receive status **Observed**. Predicted failure modes are listed separately and **must not** be represented as actual AI errors.

## 1. Project context

Exercise 1.1 inherits the reducer/Context dashboard and paginated Evidence view from Exercise 0.2 and adds a local short-video feed. Its core obligations are `IntersectionObserver({threshold:0.75})`, offscreen pause, cleanup, 100dvh scroll snap, native accessible buttons, and reduced-motion safeguards. Backend counters are reserved for Exercise 1.2.

## 2. Expected versus actual

| Dimension | Slide requirement | Actual evidence seen | Verdict |
|---|---|---|---|
| Media available | Reels reference playable video assets | Media initially absent; later playing video visible | **PASS (playback observed)** |
| Autoplay video | Visible reel eligible to play | Reel 1 `paused:false` in 375px Console screenshot | **PARTIAL** — one observation |
| Pause offscreen | Other reels paused | Reel 2 and 3 `paused:true` in same screenshot | **PARTIAL** — transition/stress unverified |
| 0.75 intersection threshold | Observer configured to specified threshold | Previous code supplied threshold 0.75, but no direct code/observer inspection from current workspace | **SOURCE REVIEW PENDING** |
| Cleanup | `disconnect()` and video `.pause()` on unmount | No observer-disconnect instrumentation attached | **NOT VERIFIED** |
| CSS feed | 100dvh snap, cover + overlay | UI visible on desktop/mobile | **PARTIAL** — snap and overflow unmeasured |
| Accessibility | Semantic buttons, clear focus/ARIA, reduced motion | Buttons visible; no keyboard/assistive test evidence | **NOT VERIFIED** |
| 60fps video/performance | Optimized feed, actual media/frames | Label `TARGET 60 FPS` only; no frame stats | **NOT VERIFIED** |
| Engineering validation | Test, lint, build from Exercise 1.1 | Baseline Ex0.2 results received, not full current Ex1.1 logs | **PENDING** |

## 3. Confirmed observed AI-generated issue

### EX1.1-AF01 — Missing media assets referenced by generated code

- **Classification:** Observed integration defect from AI-assisted instructions.
- **What AI specified:** `src/data/reelsClips.js` referenced `/videos/demo-01.mp4`, `/videos/demo-02.mp4`, `/videos/demo-03.mp4`, while the setup did not initially supply the actual asset files.
- **Observed symptoms:** initial browser screenshot showed a black video viewport and both `Autoplay unavailable. Select Play to retry.` and `Video unavailable. Check the local media file.`
- **Reproduction:** PowerShell `Get-ChildItem .\public\videos\ -File` returned no files; browser could not resolve playable media URLs.
- **Root cause:** non-code asset precondition was undocumented/unfulfilled when code was generated; data URLs were not backed by physical media.
- **Impact:** UI and controls rendered, but no media playback; cannot verify IntersectionObserver by visible frames.
- **Minimal correction:** add playable, properly licensed MP4 assets to `public/videos` matching the generated data contract. Do not suppress `<video onError>` status to hide the defect.
- **Verification after correction:** a later desktop screenshot shows a video frame and Pause control; a 375×812 Console screenshot shows Reel 1 unpaused while Reels 2–3 are paused.
- **Evidence files:** `evidence/reel-playback-desktop.webp`, `evidence/mobile-reels-state.webp` (both post-fix). Initial failure screenshots were shown earlier in chat but are not contained in this documentation ZIP; attach them if available.
- **Fix commit:** PENDING — user plans to commit after documentation; add real Git SHA only after commit.
- **Lesson:** Every AI-generated path to an external asset must have a preflight existence/codec/access test. The correct fix is an asset/integration fix, not arbitrary `setTimeout` or swallowed errors.

## 4. Possible risks reviewed — NOT observed incidents

| Risk ID | Classification | Failure mode | Detection | Prevention / status |
|---|---|---|---|---|
| EX1.1-R01 | Potential | Observer effect has `[isPlaying]` or similar dependencies that recreate it on every state update | Inspect deps, React Profiler, observer instrumentation | Keep dependencies stable, cleanup disconnect; pending confirmation |
| EX1.1-R02 | Potential | Previous reel continues playing when user scrolls rapidly | Snapshot after each 1→2→3 transition | Pause offscreen video, handle pending play promises; pending stress test |
| EX1.1-R03 | Potential | `video.play()` rejection reaches console as unhandled promise | Browser with autoplay restricted | Guard `.play().catch` and show retry control |
| EX1.1-R04 | Potential | Video still plays after tab change/unmount | Toggle Reels/Evidence; inspect media | Cleanup `pause`, observer `disconnect` |
| EX1.1-R05 | Potential | User presses Pause while card remains visible, observer replays unexpectedly | Pause, small scroll/resize, return | Decide explicit user-pause override behavior; test |
| EX1.1-R06 | Potential | Ticker causes motion sickness or text clipped | Emulate reduced motion and 375px | Disable motion, keep text legible and layout responsive |
| EX1.1-R07 | Accuracy hazard | Claim "60fps achieved" solely from `fpsTarget=60` and MP4 file name | Performance metrics and metadata | Report encoded FPS and rendering FPS separately |
| EX1.1-R08 | Security/ethics hazard | Treat synthetic player-labelled clips as verified esports evidence | Review source and evidence rights | Disclose illustrative nature, avoid unfounded allegations |

### 4.1 Why these are not counted as failures

These entries are engineering threat models and preventive checks. There is **one verified incident (AF01)** in the material shared, not an invented set of three AI bugs. Any new incident must have reproducible actual output before changing classification.

## 5. Verification matrix and evidence ownership

| Check | Expected | Observed proof | Status |
|---|---|---|---|
| `/videos/demo-01.mp4` direct playback | Media loads | Corrected Reel UI visible; direct URL check not separately pictured | PARTIAL |
| `paused` snapshot | Exactly one running reel | `(false, true, true)` at 375×812 | OBSERVED PASS — one snapshot |
| Rapid scroll lifecycle | Previous video paused after each transition | No sequence evidence yet | PENDING |
| Observer teardown | No active observer / playback on unmount | No instrumentation yet | PENDING |
| Browser keyboard and reduced motion | Usable and no forced motion | No specific checks reported | PENDING |
| Unit test/lint/build | Exit 0 | Only prior Exercise baseline output available | PENDING |
| FPS, CLS, WCAG | Measured and documented | No measurements/audit yet | PENDING |
| Git atomic commits | Separate feature, UI, fix and docs commits | No SHA supplied | PENDING |

## 6. Actual-failure log template for new cases

```text
Issue ID:
Status: Observed / Reproduced / Potential (separate categories)
AI-proposed snippet or claim:
Affected file and actual line range:
Reproduction steps:
Expected behavior:
Observed output and screenshot/log:
Root cause:
Minimal correction and code diff:
Verification after correction:
Real fix commit SHA:
Lesson learned:
```

## 7. Lessons learned and prevention gates

1. Asset existence is a real functional dependency; include it in setup and CI/preflight.
2. A single `paused` state snapshot corroborates playback isolation at one moment, not strict cleanup or stable frame rate.
3. Pure reducer/derived pagination from earlier labs should remain untouched when introducing local media UI state.
4. Browser autoplay is permission-dependent: muted autoplay is typical but not guaranteed; errors must be handled.
5. Reconcile accessible state with media events (`onPlay`/`onPause`) and expose keyboard-operable controls.
6. Never copy another student's device path, SHA, success metric or audit incident into this student's record.

## 8. Related documents

- [`TASK_DECOMPOSITION.md`](TASK_DECOMPOSITION.md)
- [`PROJECT_STRUCTURE.md`](PROJECT_STRUCTURE.md)
- [`README.md`](README.md)
- [`../SPRINT_2_REQUIREMENTS.md`](../SPRINT_2_REQUIREMENTS.md)
- [`../project-rules.md`](../project-rules.md)

## Evidence classification and source boundaries

- **Lab specification:** `Lab 5 Web.pdf` (user-provided slide deck), especially PDF pages 3, 6, 9–12, 15–18, and 22–26.
- **Observed in the user's current screenshots (2026-12-04):** Reel 1 is playing (`paused: false`), Reels 2 and 3 are paused; an earlier screenshot showed a playing Reel and working Pause/Unmute controls on desktop. An initial screenshot showed missing video files and browser media errors, subsequently corrected by supplying playable MP4 assets.
- **User-reported, earlier checkpoints:** Exercise 0.2: `14/14` tests passed; ESLint passed; Vite build transformed `48` modules; filter TanVuu showed 6 of 7 records on page 1 of 2. Those findings belong to the **inherited baseline**, not to unexecuted Exercise 1.1-specific tests.
- **Pending:** Full viewport transition matrix, reduced-motion testing, cleanup under unmount, measured rendering FPS, CLS, complete WCAG audit, and final Git hashes. Never describe these as verified until evidence is collected.
- **Data integrity:** Player names, video labels and telemetry are lab demonstration metadata. Gameplay frames or labels alone are not proof of any esports allegations or verified 60fps measurements.
