# Project Structure & Architecture — Lab05 Exercise 0.1

> Architecture plan. The final directory tree and test metrics must be updated after local verification.

## 1. Scope

Exercise 0.1 introduces React 19 `useReducer`, `AppStateContext`, `AppDispatchContext`, a dispatch-only theme toggle and state consumers. It preserves React Router and Context Form Engine functionality inherited from Lab04 Exercise 1.3.

## 2. Stack

React 19; JavaScript/JSX; Vite; React Router v7; whichever linter the generated `package.json` actually specifies; Node native test runner (`node --test`). The exercise itself does not require WebSocket, Firebase, MongoDB or WebMCP.

## 3. Target Directory Tree

```text
Lab05_Exercise_0_1/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── state/appReducer.js
│   ├── context/
│   │   ├── appContexts.js
│   │   ├── AppProvider.jsx
│   │   ├── useAppState.js
│   │   └── useAppDispatch.js
│   ├── components/lab5/
│   │   ├── ThemeToggle.jsx
│   │   ├── StateControls.jsx
│   │   └── EvidenceShell.jsx
│   ├── lab5.css
│   ├── form/                   # inherited Lab04 form code
│   ├── components/             # inherited PeopleLayout and PersonDetail
│   └── data/scientists.js      # inherited Lab03/Lab04 data
├── tests/
│   ├── appReducer.test.mjs
│   └── validation.test.mjs     # inherited if available
├── evidence/                   # screenshots, if captured
├── TASK_DECOMPOSITION.md
├── PROJECT_STRUCTURE.md
├── AI_FAILURE_AUDIT.md
└── README.md
```

## 4. Interfaces and Responsibilities

| Module | Input | Responsibility | Output |
|---|---|---|---|
| `appReducer` | `{state, action}` | Pure action transition without side effects | New/unchanged state |
| `AppProvider` | `children` | Holds reducer state, provides stable dispatch, syncs theme DOM attribute | Provider tree |
| `AppStateContext` | provider state | Read-only observable app state | `useAppState()` |
| `AppDispatchContext` | stable dispatch function | Update without subscribing to state | `useAppDispatch()` |
| `ThemeToggle` | none | Dispatch-only theme action | Accessible control |
| `StateControls` | state and dispatch | Demo tab/page transitions | Accessible state readout |
| `EvidenceShell` | none | Compose independent consumers | `/evidence` page |

## 5. Update Flow

```mermaid
flowchart TD
  U[User action] --> D[AppDispatchContext dispatch]
  D --> R[Pure appReducer]
  R --> S[AppStateContext state]
  S --> C[StateControls re-renders]
  S --> E[useEffect with theme dependency]
  E --> DOM[documentElement.dataset.theme]
  D --> T[ThemeToggle stays dispatch-only]
```

**Caveat:** Split Context avoids direct state-context subscriptions for dispatch-only consumers; React Profiler is still required to establish actual re-render behavior, since parent re-renders or props can also cause rendering.
