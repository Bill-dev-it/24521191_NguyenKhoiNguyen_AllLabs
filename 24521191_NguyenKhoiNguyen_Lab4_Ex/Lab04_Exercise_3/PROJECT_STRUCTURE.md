# Project Structure & Architecture — Lab04 Exercise 1.3

> Project: `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_3`
> **Architecture plan, not a completed-state assertion.** Confirm the final tree after implementation.

## 1. Objective

Build a React 19 **Context-Driven Multi-Field Form Engine** with synchronous derived validation and an accessible `ShowData` inspector, while preserving the `/people` master-detail routes inherited from Exercise 1.2.

## 2. Stack and Inheritance

- React 19, Vite, JavaScript/JSX.
- React Router v7 preserved from Exercise 1.2.
- Existing lint configuration preserved from the actual Exercise 1.2 project; do not assume ESLint if `package.json` uses Oxlint.
- Native `node:test` for pure validation tests (no new testing dependency required).
- No Express/Mongoose backend: that topic appears later in the PDF and is outside the requested Exercise 1.3 scope.

## 3. Planned Directory Structure

```text
Lab04_Exercise_3/
├── src/
│   ├── App.jsx                     # Existing routes + new /validation route
│   ├── components/                # PeopleLayout, PersonDetail, PersonSkeleton (inherited)
│   ├── data/scientists.js         # SMART_PEOPLE dataset (inherited)
│   ├── form/
│   │   ├── validation.js          # Pure validation and initial values
│   │   ├── FormContext.js         # createContext + useFormContext
│   │   ├── FormProvider.jsx       # Owns values, touched state, submit state
│   │   ├── InputField.jsx         # useId + linked ARIA errors
│   │   ├── SimpleForm.jsx         # Controlled fields and submit controls
│   │   ├── ShowData.jsx           # Semantic definition-list inspector
│   │   ├── FormPage.jsx           # /validation route composition
│   │   └── form.css               # Mobile-first scoped styles
│   └── ...                        # Remaining inherited Vite files
├── tests/validation.test.mjs
├── evidence/                      # Optional real verification screenshots
├── README.md
├── TASK_DECOMPOSITION.md
├── PROJECT_STRUCTURE.md
└── AI_FAILURE_AUDIT.md
```

## 4. Component Contracts

| Module | Input | Responsibility | Output |
|---|---|---|---|
| `validateForm` | `{fullName, email, message}` | Pure synchronous validation | `{fieldName: error}` |
| `FormProvider` | `children` | Single source of truth, event handlers, derived errors | Context value |
| `useFormContext` | none | Consume context, enforce provider | Form state/methods |
| `InputField` | `name`, `label`, `type?`, `multiline?` | Controlled input and linked errors | Accessible input or textarea |
| `SimpleForm` | none | Render form; invoke provider submit | Form submission view |
| `ShowData` | `data` | Present valid submitted key-value data | `<dl>` with `<dt>/<dd>` |
| `FormPage` | none | Compose provider and form | `/validation` screen |

## 5. Data and Validation Flow

```mermaid
flowchart TD
    A["Input event"] --> B["FormProvider updates values"]
    B --> C["validateForm(values) synchronously during render"]
    C --> D["errors + isValid context"]
    D --> E["InputField aria-invalid and aria-describedby"]
    D --> F{"Submit clicked"}
    F -->|invalid| G["Show errors, no inspector"]
    F -->|valid| H["Store submitted snapshot"]
    H --> I["ShowData renders semantic dl"]
```

### State ownership

- Mutable source: `values`, `touched`, `attemptedSubmit`, `submittedData` in `FormProvider`.
- Derived (not duplicated in state): `errors`, `isValid` computed directly from current values.
- All updates originate from handlers; **no validation `useEffect`**.
- `useId()` called unconditionally within each field for stable label/error association.
- Changing any value after successful submit clears the stale inspector until a new valid submit.

## 6. Retained Routes

| Route | Responsibility |
|---|---|
| `/` | Redirect to `/people` |
| `/people` | Person directory index |
| `/people/:id` | Lazy-loaded person detail |
| `/people/invalid` | Invalid person-ID fallback |
| `/validation` | New form engine |
| `*` | Global not-found |

## 7. Limitations and Verification

This document intentionally makes no claims about scores, render counts, test results, commit hashes or actual issues until verified. Runtime behavior must be tested in the local project.
