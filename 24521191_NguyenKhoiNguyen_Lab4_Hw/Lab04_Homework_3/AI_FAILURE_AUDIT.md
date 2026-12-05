# AI FAILURE AUDIT — Lab04 Homework 03

**Policy:** This file records only **actually detected** AI-generated errors, their reproduction, fixes and proof of correction. Never fabricate failures. A deliberate Contract-First missing-module Red Test is NOT an AI failure. The user requested Git commits only after the final combined Homework 1–3 review.

## What is verified at source level (not an AI failure)

- The generated implementation uses a shared pure `validateAppeal` function in React and Express.
- React Router v7, no legacy v5 `Switch` or `Redirect`.
- Mongoose 8 `async/await` with connection settings only from `server/.env`.
- `useAppealSlaTimer` computes from absolute time rather than state decrement; adds and removes `visibilitychange`/focus listeners and aborts requests on cleanup.
- A context-driven form uses `useId`, `aria-invalid`, `aria-describedby`.
- A `useMemo` ratio calculation does not write derived results into React state.

These facts should be inspected locally before marking them as tested.

## Genuine AI error slots — PENDING actual evidence

### HW3-AF01 — [real detected bug title]
- AI-generated file/code suggestion:
- Actual reproduction steps + observed incorrect behavior:
- Root cause:
- Exact fix (before / after):
- Test, DevTools screenshot and/or log proving correction:
- Future dedicated fix commit SHA and message:
- **Status: NOT YET RECORDED — never claim PASS.**

### HW3-AF02 — [real detected bug title]
- AI-generated file/code suggestion:
- Actual reproduction steps + observed incorrect behavior:
- Root cause:
- Exact fix (before / after):
- Test, DevTools screenshot and/or log proving correction:
- Future dedicated fix commit SHA and message:
- **Status: NOT YET RECORDED — never claim PASS.**

### HW3-AF03 — [real detected bug title]
- AI-generated file/code suggestion:
- Actual reproduction steps + observed incorrect behavior:
- Root cause:
- Exact fix (before / after):
- Test, DevTools screenshot and/or log proving correction:
- Future dedicated fix commit SHA and message:
- **Status: NOT YET RECORDED — never claim PASS.**

## Suggested risk-oriented test probes (NOT reported as bugs)

- Invalid player casing, routes `/dossier/himass` and `/dossier/tanvuu` followed by rapid Back/Forward.
- Empty or malicious form payload, missing attestation, HTTP-only URL, overlong statement, attempt to supply `status` in POST.
- Deadline crossed between frontend check and POST; backend must return 409.
- Background tab inactive for several minutes; timer correct on return with no leaked listener.
- Slow network during dossier changes: AbortController should suppress stale response.
- Keyboard focus to form labels, checkbox, alert; 320/375px screen overflow and Lighthouse accessibility.

Document an item in one of the three sections **only after the failure is genuinely reproduced and corrected**. It must have a specific descriptive `fix(lab04-hw3): ...` commit during the later joint Git session where an actual correction exists. No fake replays of already fixed mistakes.
