# TASK DECOMPOSITION — Lab04 Homework 03

## Goal

A full-stack **Esports Fair-Play Appeal Tribunal** based on the PDF's Himass and TanVuu case study. Implement reusable React routing, Context validation, an absolute-time SLA timer and MongoDB-backed appeals; preserve earlier Lab04 homework and lab exercise routes.

## Stage-by-stage Contract-First delivery

| Stage | Tasks / contract | Test / evidence | Status |
|---|---|---|---|
| 0. Baseline | Copy HW2 to new HW3, exclude secrets/deps, keep inherited pages | Directory diff, `git status` | PENDING locally |
| 1. Red test | Copy shared validation/timer tests before module | `ERR_MODULE_NOT_FOUND` for shared module | PENDING locally |
| 2. API design | Shared DTO validator; Mongoose Dossier/Appeal; GET dossiers; POST appeal, status codes | `node --test` and HTTP mock-store tests | PENDING locally |
| 3. Routing | `/dossiers`, `/dossier/:playerID`, invalid ID fallback | Browser URLs, reload, devtools | PENDING locally |
| 4. Form engine | Context Provider, synchronous derived errors, useId ARIA bindings, POST | Invalid payload, valid HTTP 201, Mongo persistence | PENDING locally |
| 5. SLA | Absolute timestamp, server-offset sync, visibility/focus cleanup | Unit tests, tab-background manual test | PENDING locally |
| 6. Fairness matrix | Derived ratio from counts and peer benchmark, accessible table | Pure ratio tests, browser check | PENDING locally |
| 7. QA | Test, lint, build, 320–1024px, WCAG 2.2 AA, Lighthouse | screenshots and logs | PENDING locally |
| 8. AI audit | At least 3 real AI errors with reproduction, fix, verification and later fix commit | `AI_FAILURE_AUDIT.md` | PENDING — do not invent |
| 9. Git | Combined final QA across Homework 1–3, one commit session with atomic scope commits | Git log | DEFERRED by user |

## Four-stage Contract-First loop

**CONTRACT**: GET `/api/dossiers/:playerID` and POST `/api/dossiers/:playerID/appeals` interfaces; form validation rules; zero tab drift SLA; ratio calculation.  
**FAIL TEST**: Run shared test before `shared/tribunalContracts.mjs` exists; capture genuine missing module error.  
**IMPLEMENT**: Pure functions, Express routes and Mongoose models, Context form, accessible UI.  
**REFACTOR & VERIFY**: Keep unit tests green; verify browser, MongoDB, tab resumption, Lighthouse; write limitations accurately.

## Manual acceptance gates

- [ ] 2 distinct valid dossier routes; unknown player handles 404.
- [ ] Pure Context validation does not use useEffect for each keystroke.
- [ ] POST cannot bypass backend validation; rejected fields are not stored.
- [ ] Matrix computed from source data without extra React setState.
- [ ] Timer uses wall clock plus server offset and resynchronizes on `visibilitychange`.
- [ ] MongoDB seed idempotent; appeal survives page reload.
- [ ] Inherited Swipe/Gallery/People/Validation routes still function.
- [ ] Manual keyboard/focus/mobile evidence and actual Lighthouse report.
- [ ] Three real AI failure records with independent verified fixes.
- [ ] Final Git only after HW1/2/3 joint acceptance.
