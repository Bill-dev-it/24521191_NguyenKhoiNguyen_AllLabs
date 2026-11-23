# AI Failure Audit — Lab04 Exercise 1.3: Synchronous Context Form Engine

> **Scope:** `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_3`
> **Integrity:** This is a living audit. No AI-generated coding error has yet been confirmed *in Exercise 1.3* by the evidence provided. The entries below are **Potential Risks**, not observed defects.

## 1. Project Context

Exercise 1.3 inherits the working people directory, dynamic detail routes and lazy loading from Exercise 1.2. It introduces Context-driven multi-field validation (`FormContext`, `InputField`, `SimpleForm`) and a valid-submit `ShowData` inspector.

## 2. Requirements and Expected vs Actual

| Dimension | Expected | Actual | Verdict |
|---|---|---|---|
| Validation | Synchronous `validateForm(values)` during render | Pending local verification | NOT VERIFIED |
| Context | `createContext`/`useContext`, one state owner | Pending local verification | NOT VERIFIED |
| Accessibility | `useId`, labels, `aria-invalid`, `aria-describedby` | Pending DevTools/browser check | NOT VERIFIED |
| Form submit | Invalid data blocked; valid data displayed through `<dl>` | Pending browser check | NOT VERIFIED |
| Regression | `/people/:id` still works, with lazy chunk | Pending browser/build check | NOT VERIFIED |

## 3. Potential AI Failure Modes — DO NOT CLAIM AS OBSERVED

| ID | Classification | Potential failure | Detection | Prevention |
|---|---|---|---|---|
| EX1.3-R01 | Potential Risk | AI uses `useEffect` to copy errors into state, creating render waterfalls | Review code and React Profiler | Compute `errors = validateForm(values)` synchronously |
| EX1.3-R02 | Potential Risk | Input labels and error messages have mismatched IDs | Inspect DOM, `aria-describedby` and accessibility tree | Use stable `useId()` inside each field |
| EX1.3-R03 | Potential Risk | Native HTML validation blocks custom submit handler, leaving no visible app errors | Submit invalid form and check UI | Use `noValidate` and derive controlled error display |
| EX1.3-R04 | Potential Risk | Stale `ShowData` persists after a value changes following successful submission | Submit valid values, edit one field | Clear `submittedData` in the change handler |
| EX1.3-R05 | Potential Risk | Rebuilding `App.jsx` removes existing `/people/:id` route | Navigate inherited URLs after change | Preserve existing routes, add only `/validation` |

## 4. Observed Issue Log (Only add real incidents)

**No confirmed coding incident has been supplied yet for Exercise 1.3.** For each actual issue discovered while implementing, fill in:

```text
Issue ID:
Status: Observed / Reproduced in controlled test / Potential risk
Source module:
AI-generated snippet / assumption:
Reproduction steps:
Expected result:
Actual result (terminal output or screenshot):
Root cause:
Minimal correction:
Verification after fix:
Fix commit hash (actual, not fabricated):
Engineering lesson:
```

## 5. Verification Matrix

| Command / check | Actual output or evidence | Status |
|---|---|---|
| `npm run test` | Not yet provided | PENDING |
| `npm run lint` | Not yet provided | PENDING |
| `npm run build` | Not yet provided | PENDING |
| Invalid form screenshot | Not yet provided | PENDING |
| Valid `ShowData` screenshot | Not yet provided | PENDING |
| Existing people routes regression check | Not yet provided | PENDING |
| `git log --oneline` for 3 commits | Not yet provided | PENDING |

## 6. Lessons Learned (To complete after verification)

- Keep validation pure and derived from source state.
- Verify field labeling and screen-reader messages in the DOM, not just CSS.
- Distinguish automated tests, manual checks and unverified claims.
- Keep Git history authentic: commit real milestones and document actual fixes.
