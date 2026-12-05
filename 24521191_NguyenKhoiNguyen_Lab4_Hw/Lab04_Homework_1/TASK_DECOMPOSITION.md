# Task Decomposition — Lab04 Homework: Photo & Evidence Gallery

## Source and Scope
Primary specification: `[UIT-S3T] Lab 4.pdf`, p.19; supporting code contract p.29. Slide numbering of Homework is inconsistent; this document uses the feature name as the source of truth.

## Strict 4-Stage Contract-First Loop
```mermaid
flowchart LR
    A[1. CONTRACT: URL & dialog contract] --> B[2. FAIL TEST: state helper tests]
    B --> C[3. IMPLEMENT: gallery + modal]
    C --> D[4. REFACTOR: focus, a11y, layout]
```
This template supplies tests; **do not mark a red-phase test complete unless it was actually run before implementation**.

## Contract
- `GET /gallery?category=nature`: filtering represented in URL.
- `GET /gallery?category=travel&photoId=p02`: native modal opens on deep link.
- Invalid `photoId`: safe noncrashing fallback and clear action.
- Browser Back, Escape, Close: URL/modal remain synchronized.
- WCAG 2.2 AA: labels, contrast, full keyboard path, focus management, noncolor-only state.
- Lighthouse Performance 100: measurable target, **not claimed achieved** without clean-profile verification.

## Milestones
| ID | Task | Deliverable | Acceptance | Status |
|---|---|---|---|---|
| M0.1 | Inherit Lab04 Exercise 1.3 | React 19/Vite/Router baseline | Existing routes remain intact | Pending |
| M0.2 | Define URL state model | galleryState.js | Filter/open/close pure tests | Pending |
| M1.1 | Contract-first tests | galleryState.test.mjs | Red then green evidence captured | Pending |
| M1.2 | Category filters | PhotoGalleryLayout.jsx | URL refresh preserves filter | Pending |
| M2.1 | Native lightbox | HTML dialog | Deep link, Escape, close, Back | Pending |
| M2.2 | Accessibility | labels, focus restore, reduced motion | Keyboard/screen-reader audit | Pending |
| M3.1 | Responsive visuals | gallery.css | 320px, 375px, 768px, desktop | Pending |
| M3.2 | Lighthouse | Chrome clean profile | 100/100 performance or document discrepancy | Pending |
| M4.1 | Governance docs | 4 Markdown files | Accurate verified results | Pending |
| M4.2 | Git | atomic Conventional Commits | no secrets/build artifacts | Pending |

## Evidence Checklist
- Browser gallery all/categories, URL state, modal deep link, Escape, Back and invalid photo ID.
- Keyboard Tab, active focus inside dialog, focus returned after close.
- Chrome Lighthouse report and accessibility scan; avoid claiming 100/100 without proof.
- `npm run test`, `npm run lint`, `npm run build` outputs.
- `git log --oneline` and `git status --short`.

## Commit Plan
1. `chore(lab04-hw-gallery): inherit React Router baseline`
2. `test(lab04-hw-gallery): define URL state contract`
3. `feat(lab04-hw-gallery): add category deep linking and lightbox`
4. `fix(lab04-hw-gallery): refine focus management and responsive layout` (only if a real fix is needed)
5. `docs(lab04-hw-gallery): record verified WBS and AI audit`
