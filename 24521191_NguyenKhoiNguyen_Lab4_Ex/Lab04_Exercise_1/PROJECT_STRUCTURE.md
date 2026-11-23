# Project Structure & Architecture — Lab04 Exercise 1.1

**Project:** `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_1`  
**Exercise:** Performance & Resiliency Architectural Upgrades  
**Stack:** React 19, Vite 8, JavaScript/JSX, ESLint, CSS  
**Scope:** lazy-load one person detail component with an accessible Suspense fallback. No router or backend in Exercise 1.1.

## 1. Overview & Cross-Lab Continuity

- **Lab03 Exercise 2:** Supplies the seven `SMART_PEOPLE` records with stable `id`, `name`, `age`, and `iq` fields.
- **Lab04 Exercise 1.1 (current):** Reuses those records, renders a People Directory, lazy-loads `PersonDetail`, and shows `PersonSkeleton` during module loading.
- **Lab04 Exercise 1.2 (next):** Will introduce React Router v7, nested routes and `useParams`; any reuse of Ex1.1 components should be explicitly verified rather than assumed.
- **Lab04 Exercise 1.3 (later):** Will implement synchronous Context validation in a separate exercise project.

**Companion documents:** [`TASK_DECOMPOSITION.md`](./TASK_DECOMPOSITION.md), [`AI_FAILURE_AUDIT.md`](./AI_FAILURE_AUDIT.md), [`../project-rules.md`](../project-rules.md).

## 2. Technology Stack

| Category | Current selection | Role |
| :--- | :--- | :--- |
| UI library | React 19 / React DOM | Functional components, `lazy`, `Suspense` |
| Bundler / development server | Vite 8 (8.3.8 shown in supplied build screenshot) | JSX transforms, dev server, dynamic JS chunk output |
| Language | JavaScript / JSX | Component modules (`.jsx`, `.js`) |
| Static analysis | ESLint | Lint and React hook rules |
| Styling | Plain CSS (mobile-first) | Shared panel dimensions, shimmer animation, responsive grid |
| Test verification | Browser DevTools + lint/build | Network, Console, accessibility, performance and production artifact inspection |

**Not installed solely for Exercise 1.1:** React Router, MongoDB, Express, TypeScript, and an additional test runner. Check `package.json` before making any stronger version/dependency claims.

## 3. Directory Structure

The core files below are based on the code developed in this conversation and the user's VS Code screenshots. Entries labeled **planned** are not claimed to exist yet. Vite-generated names can vary.

```text
24521191_NguyenKhoiNguyen_Lab4_Ex/
├── project-rules.md                     # Lab04-specific governance supplement (add from package)
├── Lab04_Exercise_1/
│   ├── TASK_DECOMPOSITION.md            # WBS and Contract-First roadmap
│   ├── PROJECT_STRUCTURE.md             # This architecture record (add from package)
│   ├── AI_FAILURE_AUDIT.md              # Verified failures vs. risks (add from package)
│   ├── README.md                        # Vite scaffold / project introduction
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── public/
│   ├── src/
│   │   ├── main.jsx                     # Mount React App with StrictMode
│   │   ├── index.css                    # Global reset and design tokens
│   │   ├── App.jsx                      # Page composition and lazy import
│   │   ├── App.css                      # Mobile-first panels, grid, skeleton
│   │   ├── components/
│   │   │   ├── PersonDetail.jsx         # Default-exported person detail
│   │   │   └── PersonSkeleton.jsx       # Accessible loading fallback
│   │   └── data/
│   │       └── scientists.js            # SMART_PEOPLE inherited from Lab03
│   ├── evidence/                        # (planned) authentic screenshots
│   ├── dist/                            # Generated production build; ignored by Git
│   │   └── assets/
│   │       ├── index-*.js
│   │       ├── index-*.css
│   │       └── PersonDetail-*.js         # Separate lazy chunk; observed in build
│   └── node_modules/                    # Local dependencies; ignored by Git
├── Lab04_Exercise_2/                   # Reserved for Exercise 1.2
└── Lab04_Exercise_3/                   # Reserved for Exercise 1.3
```

The repository in the supplied Explorer screenshots has the three Exercise folders but **no verified Git commit** for Exercise 1.1 yet.

## 4. Component Responsibilities

| Component / module | Source | Responsibility | Props / state |
| :--- | :--- | :--- | :--- |
| `App` | `src/App.jsx` | Render People Directory and Selected Profile region; trigger lazy boundary | Stateless in current implementation |
| `PersonDetail` | `src/components/PersonDetail.jsx` | Render semantic profile details with `<article>` and `<dl>` | `{ person }`, selected from `SMART_PEOPLE` |
| `PersonSkeleton` | `src/components/PersonSkeleton.jsx` | Present a loading region and visual placeholders while module import is pending | No required props in current JSX version |
| `SMART_PEOPLE` | `src/data/scientists.js` | Fixed demo data reused from Lab03 Ex2 | Seven objects: `id`, `name`, `age`, `iq` |
| `App.css` | `src/App.css` | Layout, shared `.detail-panel` geometry, responsive breakpoint and shimmer | CSS only |
| `index.css` | `src/index.css` | Global typography, background, surface/border/accent tokens | CSS only |

### 4.1. Person detail contract

```jsx
export default function PersonDetail({ person }) {
  // Semantic details: name, ID, age and IQ
}
```

`App.jsx` currently uses the first `SMART_PEOPLE` record as the selected person; list items are not yet router navigation controls. Avoid labeling this as a complete master-detail router before Exercise 1.2.

### 4.2. Lazy-load boundary contract

```jsx
import { lazy, Suspense } from 'react';
import PersonSkeleton from './components/PersonSkeleton.jsx';

const PersonDetail = lazy(() => import('./components/PersonDetail.jsx'));

// Within App render:
<Suspense fallback={<PersonSkeleton />}>
  <PersonDetail person={selectedPerson} />
</Suspense>
```

The module has a **default export**, which React's `lazy()` expects. The production build output confirms `PersonDetail` is separated into its own JavaScript asset.

## 5. Rendering & Loading Lifecycle

```mermaid
sequenceDiagram
    participant Browser
    participant App as App.jsx / Suspense
    participant Skeleton as PersonSkeleton.jsx
    participant Chunk as PersonDetail lazy chunk

    Browser->>App: Initial page render
    App->>Chunk: import('./components/PersonDetail.jsx')
    Note over App,Chunk: Module Promise pending
    App->>Skeleton: Render accessible fallback
    Chunk-->>App: Module resolves (default export)
    App->>Skeleton: Unmount fallback
    App->>Browser: Render PersonDetail for selected person
```

### Layout and accessibility

- `.detail-panel` is applied to both the fallback and the finished card; CSS uses `min-height: 280px`, `padding: 1.5rem`, and `border-radius: 1rem`.
- Base mobile layout uses one column; desktop enhancement begins at `@media (min-width: 768px)`.
- `PersonSkeleton` uses `aria-busy="true"`, `aria-live="polite"`, descriptive loading text and `aria-hidden="true"` on decorative placeholders.
- CSS honors `prefers-reduced-motion: reduce` by disabling skeleton animation.
- **Open check:** Shared minimum height does not guarantee actual equal height, no overflow, or CLS = 0. Those require real browser measurements.

## 6. Build & Verification Record

| Check | Observed | Follow-up |
| :--- | :--- | :--- |
| Development render | People Directory shown at 375px | Test 320/768/1024px, horizontal overflow |
| Dynamic import | `PersonDetail.jsx` HTTP 200 in Network; initiator `App.jsx` | Capture relevant request screenshot |
| Production code splitting | `dist/assets/PersonDetail-BSbXBEFE.js` (~0.87 kB) in successful Vite build | Output filename changes with builds; do not commit `dist/` |
| Static analysis | `npm run lint` shown without errors | Rerun before commit |
| Build | `npm run build` successful; 21 modules transformed | Rerun before commit |
| Accessibility / loading | Loading attributes present in source | Capture rendered loading DOM and verify assistive-tech behavior |
| Runtime errors | DevTools red count `1` visible | Inspect Console to identify origin |
| Layout shift | No Performance measurement captured | Record CLS if measured; avoid unverified zero-CLS claim |
| Git | User stated `git add`/`git commit` not yet done | Stage and commit only after final checks |

## 7. Scope Boundaries & Next Steps

**Exercise 1.1 includes only** JSX lazy loading, Suspense, loading UI, inherited data and responsive presentation. **Exercise 1.2** will introduce nested React Router routes and URL IDs; **Exercise 1.3** will introduce Context-driven synchronous form validation. `AI_FAILURE_AUDIT.md` and the WBS must be updated when new evidence is observed; never copy another student's implementation history or commit hashes.
