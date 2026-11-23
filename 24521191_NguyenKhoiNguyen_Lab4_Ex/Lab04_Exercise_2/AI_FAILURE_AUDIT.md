# AI Failure Audit — Exercise 1.2: React Router v7 Master–Detail

> **Evidence integrity:** This is an audit template, not a claim of verified failures. Fill observed incidents only after reproducing them. A hypothetical risk is not an actual AI-generated coding failure.

## 1. Project Context

Exercise 1.2 introduces React Router v7 declarative routes, nested `PeopleLayout`, active `NavLink`, dynamic `useParams` lookup, semantic `<dl>` and explicit invalid-ID handling. It inherits the Lab03 `SMART_PEOPLE` data and Exercise 1.1 lazy loading / skeleton behavior.

## 2. Expected vs Actual

| Dimension | Expected | Actual evidence | Verdict |
| --- | --- | --- | --- |
| Router API | `Routes`, `Route`, `Outlet`, `NavLink` from `react-router` v7 | Pending local inspection | Not verified |
| Dynamic params | `/people/:id`, `useParams`, stable lookup | Pending browser check | Not verified |
| Fallback | Invalid ID renders 404 without crashing | Pending browser check | Not verified |
| Lazy loading | `React.lazy` + `<Suspense>` | Pending Network/build check | Not verified |
| Responsive | Mobile one-column, desktop grid | Pending viewport checks | Not verified |

## 3. Confirmed AI-Generated Failure Incidents

No confirmed Exercise 1.2 incident has yet been supplied. Add an entry for every **reproduced** defect, using:

### EX1.2-AFxx — [Short observed defect title]

- **Status:** Observed / Reproduced in controlled test
- **Affected file / exact code:**
- **Reproduction steps:**
- **Expected / actual behavior:**
- **Root cause:**
- **Fix applied:**
- **Verification after fix:**
- **Fix commit (real hash):**
- **Screenshot/log evidence:**

## 4. Potential Risks (Not Confirmed Bugs)

| Risk | What to check | How to prevent |
| --- | --- | --- |
| React Router v5 hallucination | `Switch`, `Redirect`, `component=` or `exact` accidentally used | Require v7 `Routes`, `Route`, `Navigate`, `element=` |
| Missing `<Outlet />` | Child route matches URL but detail does not render | Test nested route in browser |
| Numeric/string param mismatch | Route ID cannot match data record | `people.find(p => p.id === id)` with stable string IDs |
| `role` property missing | UI displays empty data | Explicit fallback; do not invent legacy data |
| Broken lazy import | Detail fails to load or separate chunk absent | Check DevTools, build artifacts |

## 5. Verification Matrix

| Check | Expected | Actual | Result |
| --- | --- | --- | --- |
| `npm run lint` | No errors | Pending | Pending |
| `npm run build` | Successful | Pending | Pending |
| `/people/sp-1` | Known record | Pending | Pending |
| `/people/invalid` | 404 state | Pending | Pending |
| Browser back and forward | Correct active state | Pending | Pending |
| Network / production chunks | Separate lazy module | Pending | Pending |
| Mobile 375px | No horizontal overflow | Pending | Pending |

## 6. Lessons Learned

Complete this section after actual testing and any remediation. Do not copy another student's incident history or commit hashes.
