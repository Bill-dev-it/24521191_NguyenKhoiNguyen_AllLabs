# Project Structure & Architecture — Exercise 1.2

> **Planned/target structure.** Verify the local project tree after implementing. This file intentionally does not claim that unverified files exist.

## 1. Overview

Exercise 1.2 migrates a single-view React 19 application to **React Router v7** in **declarative mode**, implementing nested layout architecture, active navigation and resilient master–detail routes. Inherits `SMART_PEOPLE` from Lab03 Exercise 2 and accessible lazy loading from Lab04 Exercise 1.1.

## 2. Stack

- React 19, JavaScript/JSX, Vite, ESLint
- `react-router` v7
- Native semantic HTML, mobile-first CSS

## 3. Target Directory Tree

```text
Lab04_Exercise_2/
├── README.md
├── TASK_DECOMPOSITION.md
├── PROJECT_STRUCTURE.md
├── AI_FAILURE_AUDIT.md
├── package.json
├── package-lock.json
├── eslint.config.js
├── index.html
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── data/
│   │   └── scientists.js
│   └── components/
│       ├── PeopleLayout.jsx
│       ├── PersonDetail.jsx
│       └── PersonSkeleton.jsx
└── public/
```

## 4. Routing Contract

| URL | Purpose | Component |
| --- | --- | --- |
| `/` | Redirect | `<Navigate to="/people" replace />` |
| `/people` | Master directory + welcome view | `PeopleLayout` + index child |
| `/people/:id` | Dynamic profile | `PeopleLayout` + lazy `PersonDetail` |
| Unknown URL | Top-level 404 | `AppNotFound` |
| `/people/invalid` | Entity 404 | Guard in `PersonDetail` |

## 5. Component Responsibilities

| Component | Responsibility | State/props |
| --- | --- | --- |
| `App` | Routes, root redirect, Suspense, wildcard route | `SMART_PEOPLE` injected as props |
| `PeopleLayout` | Shared navigation, active links, nested `<Outlet />` | `people` |
| `PersonDetail` | Read `useParams()`, `people.find`, semantic details, missing-ID 404 | `people` |
| `PersonSkeleton` | Accessible fallback while lazy module downloads | No mandatory props |

## 6. Navigation & Loading Flow

```mermaid
sequenceDiagram
    participant U as User
    participant N as NavLink
    participant R as React Router
    participant L as PeopleLayout
    participant P as PersonDetail
    U->>N: Select a person
    N->>R: Navigate to /people/:id
    R->>L: Keep shared master layout
    L->>P: Render child via Outlet
    P->>P: useParams() + people.find()
    alt Matching id
        P-->>U: Semantic profile details
    else Invalid id
        P-->>U: 404 Person Not Found
    end
```

## 7. Validation Notes

- Dataset has `id`, `name`, `age`, and `iq`, **not necessarily `role`**. The detail UI must use a visible fallback if `role` is absent; do not invent personal data.
- The project uses one `<BrowserRouter>` in `main.jsx`.
- Verify mobile-first 320px/375px and two-column CSS Grid at desktop widths.
- Inspect Network and `dist/assets` to confirm lazy splitting; avoid claiming CLS=0 without measuring.
