# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 0.1

> Project: `24521191_NguyenKhoiNguyen_Lab5_Ex/Lab05_Exercise_0_1`
> Scope: Pure `useReducer` + Split Context (Lab 5 slide 7; code contract slide 22)
> Status: IN PROGRESS — only mark checks complete after running them.

## 1. Mandatory Strict Four-Stage Contract-First Loop

```mermaid
flowchart LR
  A["1 CONTRACT: reducer actions and context API"] --> B["2 FAIL TEST: red reducer tests"]
  B --> C["3 IMPLEMENT: pure reducer and split providers"]
  C --> D["4 REFACTOR: responsive UI and profiler verification"]
```

- **Contract:** `appReducer(state, action)` is pure, `AppStateContext` contains state, and `AppDispatchContext` contains only stable `dispatch`.
- **Fail Test:** Write reducer tests **before** `appReducer.js`; retain the actual failing output if executed. A claim of red-first TDD requires evidence.
- **Implement:** Use `useReducer`, separate contexts, theme toggle and navigation controls. Keep Lab04 legacy routes working.
- **Refactor:** Synchronize `document.documentElement.dataset.theme` with an Effect scoped to `[state.theme]` (never inside reducer), verify accessibility, check browser rendering and record proof.

## 2. Cross-Lab Inheritance

| Source | Inherited or changed | Decision | Validation |
|---|---|---|---|
| Lab04 Exercise 1.3 `/people` and `/people/:id` | Keep existing nested routes and lazy detail | REUSE | Both routes still work |
| Lab04 Exercise 1.3 `/validation` | Keep existing context-driven form | REUSE | Input and validation continue to work |
| Lab04 FormProvider | Study previous monolithic context interface | REFERENCE | Explain why global app dispatch is split |
| Lab05 Exercise 0.1 | New reducer, AppStateContext and AppDispatchContext | NEW | Reducer tests, UI, Profiler |

## 3. Milestones and Acceptance Criteria

### M0 — Repository & Baseline
| Task ID | Description | Deliverable | Acceptance criteria | Status |
|---|---|---|---|:---:|
| EX0.1-M0.1 | Scaffold Vite React JSX project | package files and Vite config | `npm run dev` works | [ ] |
| EX0.1-M0.2 | Copy Lab04 Exercise 1.3 source (not dist or node_modules) | `src/`, legacy form tests | Existing `/people` and `/validation` routes preserved | [ ] |
| EX0.1-M0.3 | Define reducer and context contracts | planned action list | States, actions and default behavior documented | [ ] |

### M1 — FAIL TEST and Pure Reducer
| Task ID | Description | Deliverable | Acceptance criteria | Status |
|---|---|---|---|:---:|
| EX0.1-M1.1 | Author reducer tests before implementation | `tests/appReducer.test.mjs` | Initial red test captured if actually performed | [ ] |
| EX0.1-M1.2 | Implement `appReducer` and `initialState` | `src/state/appReducer.js` | No mutation, deterministic transitions, green tests | [ ] |

### M2 — Split Context
| Task ID | Description | Deliverable | Acceptance criteria | Status |
|---|---|---|---|:---:|
| EX0.1-M2.1 | Create State and Dispatch contexts | `src/context/appContexts.js` | Two distinct providers | [ ] |
| EX0.1-M2.2 | Implement protected context hooks | `useAppState.js`, `useAppDispatch.js` | Clear failure outside provider | [ ] |
| EX0.1-M2.3 | Integrate `AppProvider` in `main.jsx` | `AppProvider.jsx`, `main.jsx` | Theme DOM synchronization only via `[state.theme]` effect | [ ] |

### M3 — Responsive Integration
| Task ID | Description | Deliverable | Acceptance criteria | Status |
|---|---|---|---|:---:|
| EX0.1-M3.1 | Build dispatch-only ThemeToggle | `ThemeToggle.jsx` | No `useAppState` subscription | [ ] |
| EX0.1-M3.2 | Build app-state consumers and shell | `StateControls.jsx`, `EvidenceShell.jsx`, `lab5.css` | State visibly updates, buttons have 44px targets | [ ] |
| EX0.1-M3.3 | Add `/evidence` route and preserve legacy routes | `App.jsx` | All navigation paths render successfully | [ ] |

### M4 — Verification & Governance
| Task ID | Description | Deliverable | Acceptance criteria | Status |
|---|---|---|---|:---:|
| EX0.1-M4.1 | Test, lint and production build | terminal screenshots | `npm run test`, `npm run lint`, `npm run build` pass | [ ] |
| EX0.1-M4.2 | Profile ThemeToggle with state-only change | React DevTools Profiler capture | No ThemeToggle commit caused solely by page/tab state changes | [ ] |
| EX0.1-M4.3 | Update docs and audit | README, PROJECT_STRUCTURE, AI_FAILURE_AUDIT | No fabricated bugs or performance claims | [ ] |
| EX0.1-M4.4 | Make scoped atomic commits | Git log | No unrelated files staged, history preserved | [ ] |

## 4. Submission Evidence Checklist

- [ ] Failing reducer test image, **only if actually observed**
- [ ] Passing unit tests + lint + Vite build terminal
- [ ] Dark and light theme screenshots
- [ ] `/people/sp-1` and `/validation` regression screenshots
- [ ] React DevTools Profiler recording of dispatch-only ThemeToggle during tab/page changes
- [ ] Git commit log and `git status --short`

## 5. Commit Plan

- `chore(lab05-ex0.1): scaffold React application and inherit Lab04 baseline`
- `feat(lab05-ex0.1): implement pure reducer with split state dispatch context`
- `docs(lab05-ex0.1): record architecture tests and engineering audit`

These are planned boundaries, not existing commits. Before each commit inspect `git diff --cached`.
