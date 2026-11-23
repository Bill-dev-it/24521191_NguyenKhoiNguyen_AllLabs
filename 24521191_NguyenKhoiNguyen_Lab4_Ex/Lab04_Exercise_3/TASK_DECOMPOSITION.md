# Task Decomposition & Contract-First Roadmap — Lab04 Exercise 1.3

> Project: `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_3`
> Scope: **Exercise 1.3 — Synchronous Context Form Engine** (PDF pages 13–15, 23–24)
> Status: **IN PROGRESS** — update checkboxes only after real verification.

## 1. Strict Four-Stage Contract-First Loop

```mermaid
flowchart LR
    A["1 CONTRACT: Form values, errors, field contract"] --> B["2 FAIL TEST: negative cases before validator"]
    B --> C["3 IMPLEMENT: Context + Form + Inspector"]
    C --> D["4 REFACTOR: accessibility, responsiveness, green checks"]
```

| Phase | Contract / verification action |
|---|---|
| CONTRACT | Define `INITIAL_FORM_VALUES`, `validateForm(values): errors`, `FormContext` interface and submit result format. |
| FAIL TEST | Write tests for missing fields, malformed email and accepted valid data *before* implementing `validation.js`; capture the failing test output. |
| IMPLEMENT | Add `FormProvider`, `InputField`, `SimpleForm`, and `ShowData` without effect-based validation. |
| REFACTOR | Verify stable IDs, focus, error linkage, accessible JSON definition list, responsive CSS, lint/build/tests. |

**Integrity note:** A written plan does not demonstrate that red-first TDD occurred. Record the actual failing run if observed; otherwise mark it `Not verified`.

## 2. Cross-Lab Inheritance Matrix

| Source | Legacy purpose | Target | Decision | Verification |
|---|---|---|---|---|
| Lab03 Exercise 2 `SMART_PEOPLE` | Stable people data | `src/data/scientists.js` | REUSE via Ex1.2 | Confirm source file and matching IDs |
| Lab04 Exercise 1.1 | Lazy profile + skeleton | `src/components/PersonDetail.jsx`, `PersonSkeleton.jsx` | REUSE via Ex1.2 | Separate PersonDetail chunk after build |
| Lab04 Exercise 1.2 | `/people/:id`, navigation and fallback | `App.jsx`, `PeopleLayout.jsx` | REUSE / EXTEND | Existing routes remain functional |
| Lab04 Exercise 1.3 | Synchronous validation and submitted inspector | `src/form/*` | NEW | Tests and browser results |

## 3. Milestones and Tasks

### M0 — Setup and baseline

| Task ID | Task | Deliverable | Acceptance criterion | Status |
|---|---|---|---|:---:|
| EX1.3-M0.1 | Copy Ex1.2 source and shared configuration, excluding generated files | `src/`, package files | `/people` and `/people/:id` still work | [ ] |
| EX1.3-M0.2 | Install and verify dependencies | `package-lock.json` | `npm install`, `npm run lint`, `npm run build` succeed | [ ] |
| EX1.3-M0.3 | Define form values, validation/error interfaces, tests | `tests/validation.test.mjs` | Red-first test output captured if performed | [ ] |

### M1 — Form Context and validation (Commit 1)

| Task ID | Task | Deliverable | Acceptance criterion | Status |
|---|---|---|---|:---:|
| EX1.3-M1.1 | Implement pure synchronous validation | `src/form/validation.js` | Field errors computed without effects | [ ] |
| EX1.3-M1.2 | Implement Context contract and guarded hook | `src/form/FormContext.js` | Children can consume form state; missing provider throws useful error | [ ] |
| EX1.3-M1.3 | Implement provider and deterministic event handlers | `src/form/FormProvider.jsx` | Values have single source of truth; no validation `useEffect` | [ ] |
| EX1.3-M1.4 | Run automated validator tests and commit | `tests/validation.test.mjs`, Git | All tests pass; atomic commit records context changes | [ ] |

**Required commit scope:** `feat(lab04-ex1.3): implement synchronous form context and validation`.

### M2 — Accessible form input fields (Commit 2)

| Task ID | Task | Deliverable | Acceptance criterion | Status |
|---|---|---|---|:---:|
| EX1.3-M2.1 | Add reusable `InputField` with `useId` | `src/form/InputField.jsx` | Label, input and error IDs correlate | [ ] |
| EX1.3-M2.2 | Add controlled `SimpleForm` | `src/form/SimpleForm.jsx` | Errors update on input without `useEffect` | [ ] |
| EX1.3-M2.3 | Add `/validation` route without removing legacy routes | `App.jsx`, `src/form/FormPage.jsx` | `/people/:id` and `/validation` both load | [ ] |
| EX1.3-M2.4 | Add mobile-first CSS and manual keyboard checks | `src/form/form.css` | No overflow at 320/375px; keyboard navigation works | [ ] |

**Required commit scope:** `feat(lab04-ex1.3): add accessible context-driven input validation`.

### M3 — Inspector output, verification and documentation (Commit 3)

| Task ID | Task | Deliverable | Acceptance criterion | Status |
|---|---|---|---|:---:|
| EX1.3-M3.1 | Render only valid submitted data as a semantic list | `src/form/ShowData.jsx` | `<dl>/<dt>/<dd>` with keyed entries appears after valid submit | [ ] |
| EX1.3-M3.2 | Verify invalid submit does not show inspector | Browser screenshots | Invalid errors announced; no stale data | [ ] |
| EX1.3-M3.3 | Verify inherited routes, lint, tests and build | Command outputs/screenshots | No failing checks and legacy pages remain functional | [ ] |
| EX1.3-M3.4 | Document architecture, audit, test evidence and commits | Markdown docs, `evidence/` | Truthful outcomes, actual hashes, no invented AI failures | [ ] |

**Required commit scope:** `feat(lab04-ex1.3): render accessible submitted-data inspector`.

## 4. Verification Matrix

| Check | Expected | Actual | Status |
|---|---|---|---|
| Red-first test | Fails before validator exists | Not yet recorded | NOT VERIFIED |
| `npm run test` | 4+ validation tests pass | Not yet run | PENDING |
| `npm run lint` | No reported lint findings | Not yet run | PENDING |
| `npm run build` | Successful Vite output | Not yet run | PENDING |
| `/validation` invalid submit | Field errors, no inspector | Not yet tested | PENDING |
| `/validation` valid submit | Semantic data inspector appears | Not yet tested | PENDING |
| `/people/sp-1` | Previous person detail remains available | Not yet tested in Ex1.3 | PENDING |
| `/people/invalid` | Person not found state | Not yet tested in Ex1.3 | PENDING |
| 320, 375, 768, 1024px | No unexpected horizontal overflow | Not yet tested | PENDING |
| Git history | 3 distinct Sprint 2 commits | Not yet verified | PENDING |

## 5. Evidence and Commit Discipline

- Capture failing test (if actually performed), passing tests, browser invalid state, valid inspector state, legacy route, and `git log --oneline`.
- Run `git status --short`, `git diff --check`, and inspect the staged diff before every commit.
- Stage only the relevant Ex1.3 files. Do not commit `node_modules`, `dist`, credentials, fabricated audit results or screenshots.
- Instructor-specified **three Sprint 2 commits** take precedence over a larger artificial history.
