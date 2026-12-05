# Project Structure — Lab04 Photo Gallery Homework

## Inheritance
`Lab04_Exercise_3` (React 19 + Vite 8 + React Router v7) → `Lab04_Homework_1`.

## Tree
```text
Lab04_Homework_1/
├── src/
│   ├── App.jsx                     # Preserve /people and /validation, add /gallery
│   ├── gallery/
│   │   ├── galleryData.js          # Sample image metadata
│   │   ├── galleryState.js         # Pure URL/filter helpers
│   │   ├── PhotoGalleryLayout.jsx  # useSearchParams + native dialog
│   │   └── gallery.css             # Mobile-first responsive gallery
│   ├── components/                 # Lab04 Exercises inheritance
│   ├── form/                       # Lab04 Exercise 1.3 inheritance
│   └── data/scientists.js
├── tests/galleryState.test.mjs
├── public/gallery-fallback.svg
├── TASK_DECOMPOSITION.md
├── PROJECT_STRUCTURE.md
├── AI_FAILURE_AUDIT.md
└── README.md
```

## Data flow
```mermaid
flowchart TD
  URL[Browser URL ?category=...&photoId=...] --> Params[useSearchParams]
  Params --> Filter[Pure filterPhotos]
  Filter --> Grid[Photo thumbnail grid]
  Params --> Selected[findPhoto]
  Selected --> Dialog[Native dialog / showModal]
  Dialog --> URL
```

## Design decisions
- Category and selected-photo state are URL-derived, not mirrored into `useState`.
- `showModal`/`close` are the only imperative dialog API calls; no third-party modal package.
- Modal Close modifies only `photoId`, preserving `category`.
- Native dialog provides focus handling; trigger focus is additionally restored after close.
- Remote example photos require network and correct image-by-image alt text review before production submission.
