# Lab04 Homework — Multi-Route Photo & Evidence Gallery SPA

**Student:** Nguyen Khoi Nguyen · **ID:** 24521191

## Scope
The slide requires React Router v7 category and modal deep links (`useSearchParams`), a native HTML `<dialog>` lightbox, WCAG 2.2 AA and Lighthouse performance target 100/100. Slide source: `[UIT-S3T] Lab 4.pdf` pages 19 and 29. Its Homework numbering is inconsistent, so the **named feature specification** governs.

## Inheritance
Cloned from `Lab04_Exercise_3`. Existing `/people`, `/people/:id`, `/validation` remain functional. New route: `/gallery`.

## Run
```powershell
npm install
npm run test
npm run lint
npm run build
npm run dev
```

## URLs to test
- `/gallery`
- `/gallery?category=nature`
- `/gallery?category=travel&photoId=p02`
- `/gallery?category=technology&photoId=p03`
- `/gallery?photoId=missing`
- `/people/sp-1`
- `/validation`

## Accessibility test cases
Use keyboard Tab / Enter / Escape; verify dialog focus is initially on Close, cannot move behind modal, and returns to the opener after closing. Test mobile widths 320/375/768 and desktop. Run a screen-reader test and Chrome Lighthouse on production preview in a clean profile.

## Assets
Six images come from a public remote sample-photo service. Replace with photos that you own or are licensed to use and write alt text reflecting their *actual content*. A local SVG is a fallback only.

## Verification status
All quality gates are **PENDING** until executed on the user's computer; no Lighthouse 100 or full WCAG 2.2 AA claim has been made.

## Documentation
- `TASK_DECOMPOSITION.md`
- `PROJECT_STRUCTURE.md`
- `AI_FAILURE_AUDIT.md`
- `../project-rules.md` (inherit/extend existing rules)
