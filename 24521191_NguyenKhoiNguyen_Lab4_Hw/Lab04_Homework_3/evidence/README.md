# Manual Acceptance Checklist — Lab04 Homework 03

All items remain PENDING until actually performed on user's system.

## Part 1 — Routing

- [ ] `/dossiers` shows seeded Himass and TanVuu cases (clearly labeled synthetic)
- [ ] `/dossier/himass` and `/dossier/tanvuu` render distinct dossiers and refresh without 404
- [ ] `/dossier/unknown` returns accessible not-found UI
- [ ] `/gallery`, `/swipe`, `/people`, `/validation` still work

## Part 2 — Form + API parity

- [ ] Empty form marks missing reason, 30-char statement, and attestation with aria-describedby
- [ ] Typing updates derived validity immediately with no useEffect waterfalls
- [ ] HTTP evidence URL is rejected client & server; valid HTTPS is accepted
- [ ] Submitting valid appeal makes POST 201 and updates status from server response
- [ ] Reload shows latest appeal in dossier; MongoDB has persisted record
- [ ] Server rejects forged `status`, `caseID`, `submittedAt`, `playerID` in body with HTTP 400
- [ ] Deadline closed denies new submission with HTTP 409 even if UI bypassed

## Part 3 — SLA and matrix

- [ ] Countdown based on absolute dueAt; no `setCount(prev => prev - 1)` code
- [ ] Switch to another browser tab for at least 60 seconds; return and see correct remaining time
- [ ] `visibilitychange` / focus fetches `/api/time`; no listener leak in StrictMode
- [ ] Matrix computed from source record (matches, penalties, peer benchmark); invalid input does not produce Infinity
- [ ] `aria-live` not used to announce every one-second tick; expired state announced

## Part 4 — Accessibility / performance

- [ ] 320px and 375px layouts have no horizontal page overflow
- [ ] 768px and 1024px: table remains scrollable and controls reachable
- [ ] Keyboard tab order and visible focus ring meet WCAG 2.2 AA manual checks
- [ ] Axe / Lighthouse automated findings reviewed and addressed
- [ ] Lighthouse Performance 100 only marked PASS if actually measured on clean Chrome profile

## Evidence images / logs to collect (not prefilled)

- `screenshots/01-dossiers-desktop.png`
- `screenshots/02-himass-detail.png`
- `screenshots/03-tanvuu-detail.png`
- `screenshots/04-appeal-invalid.png`
- `screenshots/05-appeal-success-network.png`
- `screenshots/06-sla-background-resync.png`
- `screenshots/07-mobile-375.png`
- `screenshots/08-lighthouse.png`
- `logs/frontend-tests.txt`, `logs/backend-tests.txt`, `logs/build.txt`, `logs/api-smoke.txt`

## Submission contract

Do not commit until all three HWs have been independently reviewed. Three real AI error case studies need reproducible before/after evidence and later descriptive fixes; contract-first deliberate fail does not count.
