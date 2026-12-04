# Project Structure & Architecture — Lab05 Exercise 1.1

> Scope: frontend vertical Reels in a copied, independent Exercise 1.1 workspace.  
> Reference: *Lab 5 Web.pdf* PDF pages 10 and 23; Sprint 2 integration pages 11, 12 and 24.  
> Architecture description is based on the assistant-guided source structure and user screenshots; verify any local additions before final submission.

## 1. Objectives and architectural boundaries

The frontend extends Lab05 Exercise 0.2 (zero-effect EvidenceGrid) with a vertical Reels tab. The new view uses a scroll-root-scoped `IntersectionObserver` to request playback for cards reaching 75% visibility and pause other cards. Native CSS replaces legacy React ticker packages. Existing Lab04 routes and reducer/state architecture must continue to work.

**Out of scope:** database counters, mutation API, Firebase login, real-time messaging, WebMCP. Those are downstream Exercises 1.2–3.2 and Sprints 2–3.

## 2. File tree (expected; verify exact local tree)

```text
24521191_NguyenKhoiNguyen_Lab5_Ex/
├── project-rules.md                         # Shared Lab05 governance
├── SPRINT_1_REQUIREMENTS.md                # Baseline integration requirements
├── SPRINT_2_REQUIREMENTS.md                # Reels and atomic counter specification
├── SPRINT_3_REQUIREMENTS.md                # Real-time and agentic specification
└── Lab05_Exercise_1_1/
    ├── README.md
    ├── TASK_DECOMPOSITION.md
    ├── PROJECT_STRUCTURE.md
    ├── AI_FAILURE_AUDIT.md
    ├── evidence/
    │   ├── reel-playback-desktop.webp      # Screenshot from actual browser
    │   └── mobile-reels-state.webp         # Paused-state Console screenshot
    ├── public/
    │   └── videos/
    │       ├── demo-01.mp4                 # Local playable media
    │       ├── demo-02.mp4
    │       └── demo-03.mp4
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx                          # Existing routes
    │   ├── data/
    │   │   ├── scientists.js                # Inherited Lab04
    │   │   ├── evidenceClips.js             # Inherited synthetic evidence
    │   │   └── reelsClips.js                # New Reel metadata
    │   ├── state/
    │   │   ├── appReducer.js
    │   │   └── selectEvidencePage.js
    │   ├── context/
    │   │   ├── AppProvider.jsx
    │   │   ├── appContexts.js
    │   │   ├── useAppState.js
    │   │   └── useAppDispatch.js
    │   ├── components/
    │   │   └── lab5/
    │   │       ├── EvidenceShell.jsx
    │   │       ├── EvidenceGrid.jsx
    │   │       ├── EvidenceCard.jsx
    │   │       ├── StateControls.jsx
    │   │       ├── ThemeToggle.jsx
    │   │       ├── ReelsFeed.jsx           # New scroll root
    │   │       └── ReelCard.jsx            # New per-video lifecycle
    │   ├── lab5.css                        # Inherited dashboard CSS
    │   └── reels.css                       # New dedicated reels stylesheet
    ├── tests/                               # Existing unit tests; add observer tests when implemented
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

`dist/`, `node_modules/`, environment secrets and generated caches must remain untracked. The evidence images included here are actual user screenshots, not generated mock screenshots.

## 3. Component responsibilities

| Component | Input | Output / responsibilities | Ownership |
|---|---|---|---|
| `EvidenceShell` | Context, routes | Header, navigation, app state controls + EvidenceGrid | Inherited / extended |
| `EvidenceGrid` | `activeTab`, evidence list and page state | Renders `ReelsFeed` for Reels tab or filtered grid for Evidence tab | Extended from Ex0.2 |
| `ReelsFeed` | `REELS_CLIPS` array | Scroll root, stable clip mapping, passing viewportRef | New in Ex1.1 |
| `ReelCard` | `clip`, `viewportRef` | Native video, observer, playback buttons, status, cleanup | New in Ex1.1 |
| `AppProvider` | children | Pure reducer state and dispatch; DOM theme sync only | Inherited from Ex0.1 |
| `selectEvidencePage` | state | Filter/page calculation in render, no extra effects | Inherited from Ex0.2 |

## 4. Playback and lifecycle sequence

```mermaid
sequenceDiagram
    participant U as User
    participant F as ReelsFeed
    participant O as IntersectionObserver
    participant C as ReelCard
    participant V as HTMLVideoElement
    U->>F: Switch to Reels view
    F->>C: Mount cards + viewportRef
    C->>O: observe(card), threshold 0.75
    U->>F: Scroll to visible reel
    O-->>C: entry.isIntersecting true
    C->>V: play() (Promise)
    alt Autoplay accepted
        V-->>C: onPlay => Play/Pause UI
    else Browser rejects autoplay
        C-->>U: Visible retry status
    end
    U->>F: Scroll away / change tab
    O-->>C: not intersecting
    C->>V: pause()
    F->>C: Unmount when changing view
    C->>O: disconnect()
    C->>V: pause()
```

The observer's root must be the scrollable feed element (not an unrelated outer page). React StrictMode may invoke setup/cleanup extra times during development; repeated mount/unmount must not leave a listener or running video behind.

## 5. Reactive state boundaries

- `activeTab` in `AppStateContext` decides whether the Reels or Evidence view mounts.
- `ThemeToggle` is dispatch-only and remains isolated from page changes (Sprint 1 Profiler check).
- `ReelCard` owns **local, ephemeral** media UI state (`isPlaying`, `isMuted`, failure flags). This state need not live in the global reducer.
- `EvidenceGrid` retains pure pagination via `selectEvidencePage`; adding reels must not introduce `useEffect` that copies derived result arrays into state.
- The media element itself is source of truth for paused/playing. Reconcile visual controls with `onPlay`/`onPause` rather than guessing from click intent.

## 6. CSS, adaptive design and accessibility

| Concern | Primary rule | Verification |
|---|---|---|
| Viewport | `.reels-feed { height:100dvh; overflow-y:auto; }` | 375×812 and desktop |
| Snap | `scroll-snap-type:y mandatory`, `.reel-slide { scroll-snap-align:start }` | Touch scroll and wheel |
| Media fill | `width:100%;height:100%;object-fit:cover` | Aspect ratio and overflow |
| Overlay | bottom gradient with readable text | Contrast over light/dark footage |
| Interactive controls | Native `<button>` ≥44px touch area and focus-visible ring | Mouse, keyboard, touch |
| Motion | `@media (prefers-reduced-motion: reduce)` disables ticker; playback policy also needs checking | Rendering emulation |
| Live updates | `role=status`/`aria-live` only for essential user-facing messages | Screen-reader check |

**Important limitations:** Matching video dimensions reduces visual shifts but alone does not prove CLS = 0; `fpsTarget: 60` is illustrative metadata and does not demonstrate playback/rendering 60fps. Nested scrolling can be acceptable if expected but requires explicit touch/mobile inspection.

## 7. Assets and media provenance

- `public/videos/*.mp4` are served by Vite under `/videos/*.mp4`.
- Prior failure was caused by missing files at those paths, resolved by adding playable video assets.
- Player name labels and frames are not proof of actual competitive incidents. Confirm content rights before publication; use self-owned or properly licensed test clips.
- Document codec/container when verified (e.g. `ffprobe`); do not state H.264/60fps merely from `.mp4` filename.

## 8. Future Sprint 2 interfaces

```text
React ReelsFeed
   -> ReelCard (video playback and later Endorse action)
   -> HTTP PATCH /api/v2/reels/:id/endorse (Exercise 1.2)
   -> Express 5 -> Mongoose 8 -> numeric endorsements via $inc
```

The backend contract and concurrency tests are described in `../SPRINT_2_REQUIREMENTS.md`, **not implemented or verified by this Exercise 1.1 package**.

## 9. Reproducibility

```powershell
npm install
npm run test
npm run lint
npm run build
npm run dev
```

Navigate to `http://localhost:5173/evidence` and switch to Reels. Browser recordings and screenshots provide evidence for playback/observer behavior; successful `vite build` alone is insufficient.

## Evidence classification and source boundaries

- **Lab specification:** `Lab 5 Web.pdf` (user-provided slide deck), especially PDF pages 3, 6, 9–12, 15–18, and 22–26.
- **Observed in the user's current screenshots (2026-12-04):** Reel 1 is playing (`paused: false`), Reels 2 and 3 are paused; an earlier screenshot showed a playing Reel and working Pause/Unmute controls on desktop. An initial screenshot showed missing video files and browser media errors, subsequently corrected by supplying playable MP4 assets.
- **User-reported, earlier checkpoints:** Exercise 0.2: `14/14` tests passed; ESLint passed; Vite build transformed `48` modules; filter TanVuu showed 6 of 7 records on page 1 of 2. Those findings belong to the **inherited baseline**, not to unexecuted Exercise 1.1-specific tests.
- **Pending:** Full viewport transition matrix, reduced-motion testing, cleanup under unmount, measured rendering FPS, CLS, complete WCAG audit, and final Git hashes. Never describe these as verified until evidence is collected.
- **Data integrity:** Player names, video labels and telemetry are lab demonstration metadata. Gameplay frames or labels alone are not proof of any esports allegations or verified 60fps measurements.
