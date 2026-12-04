# Project Structure & Architecture — Lab05 Exercise 0.2

> Target architecture **planned**, not a claim that the files currently exist on the user's machine.

## 1. Purpose

Extend Exercise 0.1's pure `useReducer` and split providers with **zero-effect derived filtering/pagination**, responsive CSS container queries, and a semantic evidence-dashboard shell. Slides: *Lab 5 Web.pdf* pages 8–9, 22.

## 2. Expected tree

```text
Lab05_Exercise_0_2/
├── src/
│   ├── App.jsx                         # Existing Lab04 routes + /evidence
│   ├── context/                        # AppStateContext / AppDispatchContext (inherited)
│   ├── state/
│   │   ├── appReducer.js               # Adds SET_FILTER_TAG (page reset)
│   │   └── selectEvidencePage.js       # Pure filtered/sliced page selector (new)
│   ├── data/evidenceClips.js           # Synthetic records, not verified footage (new)
│   ├── components/lab5/
│   │   ├── ThemeToggle.jsx            # Dispatch-only (inherited)
│   │   ├── StateControls.jsx          # Tab selection, current state (refactor)
│   │   ├── EvidenceShell.jsx          # Adds evidence viewport (refactor)
│   │   ├── EvidenceCard.jsx           # Semantic metadata (new)
│   │   └── EvidenceGrid.jsx           # Derived pagination (new)
│   └── lab5.css                       # 100dvh + @container + 44px controls
├── tests/
│   ├── appReducer.test.mjs           # Inherited, extend as needed
│   ├── validation.test.mjs           # Inherited from Lab04
│   └── evidencePagination.test.mjs   # New pure selector tests
├── TASK_DECOMPOSITION.md
├── PROJECT_STRUCTURE.md
├── AI_FAILURE_AUDIT.md
└── README.md
```

Vite scaffold files (`index.html`, `package.json`, lock, config, `public/`) are inherited from the committed Exercise 0.1 app. Generated output (`dist`, `node_modules`) is excluded.

## 3. Data / State Flow

```mermaid
flowchart TD
    D[Sample Evidence Clips] --> S[AppProvider initialState.evidenceList]
    F[Tag filter button] --> R[Pure appReducer SET_FILTER_TAG]
    P[Pagination button] --> R2[Pure appReducer SET_PAGE]
    R --> S
    R2 --> S
    S --> C[AppStateContext]
    C --> G[EvidenceGrid]
    G --> Q[Pure selectEvidencePage in render]
    Q --> V[EvidenceCard list keyed by _id]
    AD[AppDispatchContext] --> T[ThemeToggle isolated]
```

`useMemo` may cache selector computation; it is **not** a second source of truth. No `useEffect` for filtering/slicing. A separate, legitimate `useEffect([state.theme])` inherited from Exercise 0.1 writes `document.documentElement.dataset.theme`.

## 4. Components

| Element | Role |
|---|---|
| `appReducer` | Immutable valid state transition; filter change resets page |
| `selectEvidencePage` | Pure `totalPages`, `visibleItems`, `filteredCount`, clamped page |
| `EvidenceGrid` | Filter controls, pagination, semantic status and list |
| `EvidenceCard` | Accessible article per clip ID and metadata |
| `EvidenceShell` | Shell with View mode plus evidence tab |
| `ThemeToggle` | Stable dispatch consumer, independently profiled |

## 5. Verification limits

- Test passes and Profiler behavior must be recorded from the student's machine.
- Sample clip metadata is *illustrative* and **must not be passed off as real game footage, verified telemetry, or adjudicated evidence**.
- No server, video playback, MongoDB or WebMCP in Exercise 0.2. Those belong to later exercises.
