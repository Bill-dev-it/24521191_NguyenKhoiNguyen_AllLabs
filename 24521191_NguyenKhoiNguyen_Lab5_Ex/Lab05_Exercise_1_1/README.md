# Lab05 Exercise 1.1 — Vertical Reels & IntersectionObserver

**Course:** Web Application Development (UIT)  
**Student:** Nguyen Khoi Nguyen — 24521191  
**Workspace:** `24521191_NguyenKhoiNguyen_Lab5_Ex/Lab05_Exercise_1_1`  
**Sprint:** 2 (frontend stage)  
**Status:** UI and local video playback observed; remaining lifecycle/performance/accessibility checks pending.

## Overview

Exercise 1.1 extends the Lab05 Exercise 0.2 evidence dashboard with an Instagram-style vertical short-video feed. The ReelCard component controls HTMLMediaElement playback using IntersectionObserver (`threshold: 0.75`), a native CSS scroll-snap feed, and keyboard-accessible media buttons. The Evidence tab and Lab04 routes remain part of the inherited application.

The material is **demonstration UI data**, not verified esports evidence or proof of a 60 FPS measurement. Endorsement APIs are implemented later in Exercise 1.2.

## Requirements implemented or in progress

| Feature | Implementation | Status |
|---|---|---|
| Vertical reel feed | `100dvh`, `scroll-snap-type: y mandatory` | UI visible; snap-motion matrix pending |
| Media rendering | Native `<video playsInline>` + `object-fit: cover` | Playback observed |
| Autoplay and offscreen pause | IntersectionObserver + guarded play | One state snapshot observed; transitions pending |
| User controls | Play/Pause, Mute/Unmute, visible status | Buttons shown; keyboard validation pending |
| Marquee replacement | Native CSS `@keyframes`; reduced-motion CSS | Source planned/implemented; runtime check pending |
| Cleanup | Observer disconnect + pause in effect cleanup | Source-level inspection/runtime validation pending |
| Previous Exercise regression | Evidence filter and previous routes preserved | Must recheck current Exercise run |

## Run locally

```powershell
cd 24521191_NguyenKhoiNguyen_Lab5_Ex\Lab05_Exercise_1_1
npm install
npm run test
npm run lint
npm run build
npm run dev
```

Open `http://localhost:5173/evidence`; choose the **Reels** tab. Ensure `public/videos/demo-01.mp4`, `demo-02.mp4`, `demo-03.mp4` exist and can be played directly at their `/videos/` URLs.

## Core file map

- `src/data/reelsClips.js`: stable sample reel metadata.
- `src/components/lab5/ReelCard.jsx`: media lifecycle, observer, accessible controls.
- `src/components/lab5/ReelsFeed.jsx`: vertical scroll root with mapped ReelCards.
- `src/components/lab5/EvidenceGrid.jsx`: switches between Reels/Evidence tabs.
- `src/reels.css`: scroll snap, overlay, animation and reduced-motion rules.
- `TASK_DECOMPOSITION.md`: contract-first milestone acceptance tracking.
- `PROJECT_STRUCTURE.md`: architecture and inheritance diagrams.
- `AI_FAILURE_AUDIT.md`: observed missing-media defect and potential risks.
- `../SPRINT_2_REQUIREMENTS.md`: later integration with Express + Mongoose.

## Verified screenshots

![Desktop reel video playing with pause and unmute controls](evidence/reel-playback-desktop.webp)

**Figure 1.** Browser screenshot after valid media files were supplied: playing video frame, Pause and Unmute controls and overlay; not a frame-rate measurement.

![Mobile Chrome DevTools reel playback status: reel 1 unpaused, reels 2 and 3 paused](evidence/mobile-reels-state.webp)

**Figure 2.** Chrome DevTools at 375×812 showing array states for 3 reels: Reel 1 `paused=false`, Reel 2 `paused=true`, Reel 3 `paused=true`. Single snapshot, not complete multi-scroll or cleanup verification.

## Manual test protocol

1. Open and play `/videos/demo-01.mp4` directly; verify media status and network response.
2. On Reels tab, verify only visible Reel 1 is unpaused using Console:

   ```js
   [...document.querySelectorAll('.reel-video')].map((v,i)=>({reel:i+1, paused:v.paused, currentTime:v.currentTime}))
   ```

3. Scroll 1→2→3→1 and verify every offscreen reel pauses.
4. Press Play/Pause and Mute/Unmute with mouse **and** keyboard.
5. Switch tabs and inspect for stopped media after unmount.
6. At 375px check controls fit, there is no horizontal overflow, and reduced-motion preference is respected.
7. Capture `npm run test`, `npm run lint` and `npm run build` from this Exercise separately.

## Known issue and fix

**Observed issue:** the code referenced `public/videos/demo-*.mp4` before those files existed. Browser displayed 'Autoplay unavailable' and 'Video unavailable'.  
**Correction:** supply valid local video assets, then confirm playback.  
**Evidence:** Figure 1 and Figure 2 show the corrected state. See `AI_FAILURE_AUDIT.md` for the root-cause analysis. Fix commit hash is pending.

## Security and publication

No API secret is required for this frontend exercise. Never commit private `.env` values. Verify that included videos are owned/licensed for use before pushing to a public repo. Mock labels are not proof of real incidents.

## Scope and continuity

- Sprint 1 (Ex0.1 + Ex0.2): state isolation and derived pagination.
- **Sprint 2 (Ex1.1 + Ex1.2):** this exercise provides playback UI; next stage adds atomic endorsement backend.
- Sprint 3 (Ex2.1 + Ex2.2 + Ex3.1 + Ex3.2): real-time and WebMCP, future work.

## Evidence classification and source boundaries

- **Lab specification:** `Lab 5 Web.pdf` (user-provided slide deck), especially PDF pages 3, 6, 9–12, 15–18, and 22–26.
- **Observed in the user's current screenshots (2026-12-04):** Reel 1 is playing (`paused: false`), Reels 2 and 3 are paused; an earlier screenshot showed a playing Reel and working Pause/Unmute controls on desktop. An initial screenshot showed missing video files and browser media errors, subsequently corrected by supplying playable MP4 assets.
- **User-reported, earlier checkpoints:** Exercise 0.2: `14/14` tests passed; ESLint passed; Vite build transformed `48` modules; filter TanVuu showed 6 of 7 records on page 1 of 2. Those findings belong to the **inherited baseline**, not to unexecuted Exercise 1.1-specific tests.
- **Pending:** Full viewport transition matrix, reduced-motion testing, cleanup under unmount, measured rendering FPS, CLS, complete WCAG audit, and final Git hashes. Never describe these as verified until evidence is collected.
- **Data integrity:** Player names, video labels and telemetry are lab demonstration metadata. Gameplay frames or labels alone are not proof of any esports allegations or verified 60fps measurements.
