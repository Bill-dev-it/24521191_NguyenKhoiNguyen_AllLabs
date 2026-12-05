# LAB04 Homework 02 — AI Failure Audit

**Policy:** Document only genuinely detected AI-generated mistakes with reliable evidence. The *deliberate* Contract-First missing-module FAIL TEST is not a real AI failure. At least 3 genuine, individually fixed mistakes with descriptive `fix:` commit messages are required before final homework acceptance; do not invent them.

## 1. Scope

Full-stack *Hẹn Hò Nhưng Không Yêu* Swipe Deck: keyboard/pointer, immutable LIFO Undo, derived +10/−5 score, Express 5 and Mongoose 8 persistence.

## 2. Real code-review correction during kit preparation

### HW2-AF01 — Client session ID regex mismatch

- **Detection:** Static review of the AI-generated `getSessionId()` helper: the initial regex `/^[0-9a-f-]{36}$/i` matched arbitrary 36-character hyphenated strings, while the backend required groups of UUID lengths 8-4-4-4-12.
- **Impact:** Invalid previously-stored session IDs could be sent to `GET /api/swipes`, returning 400 and preventing deck hydration.
- **Fix applied in the kit:** Client regex now enforces the same UUID group lengths as the backend `SESSION_PATTERN`.
- **Verification:** Source inspection completed; browser migration with intentionally malformed stored ID remains a local manual checkpoint. There is **no real Git fix commit yet** because the user deferred all HW commits.
- **Status:** Corrected in supplied source; awaiting local evidence and later dedicated fix commit if replaying a genuine correction is possible without falsifying chronology.

## 3. Additional failure modes to test, not fake results

| ID | Risk to actively test | Detection | Potential correction | Actual status |
|---|---|---|---|---|
| HW2-AF02 | Pointer drag interpreted as page scroll on mobile | Chrome mobile emulation and physical touch | Tune touch-action / pointer capture and document before/after | PENDING — not yet reproduced |
| HW2-AF03 | Local Undo runs while POST pending, causing divergent history | Repeated fast taps, network 3G throttling | In-flight lock + server-first mutation; regression test | PENDING — not yet reproduced |
| HW2-AF04 | Stale MongoDB callbacks/flags or hardcoded URI | Inspect server.js and server terminal | `await mongoose.connect(process.env.MONGODB_URI)` | PREVENTED by design, NOT a measured failure |
| HW2-AF05 | Score stored in separate React state and drifts after Undo | Code review and unit tests | Derive from history every render | PREVENTED by design, NOT a measured failure |

## 4. Evidence template for each remaining genuine AI failure

```markdown
### HW2-AF0X — [exact actual defect]
- AI suggestion / file / code snippet:
- Reproduction command or user interaction:
- Actual incorrect result:
- Root cause:
- Corrected code / before-after behavior:
- Verification: test output, browser screenshot, or DevTools capture:
- Fix commit SHA and specific message (`fix(lab04-hw2): ...`):
```

## 5. Automated verification checklist

- [ ] Initial Red Test screenshot captured before module implementation.
- [ ] Inherited tests and new `swipeDeck.test.mjs` passed on local project.
- [ ] `server/npm test` passed (fake store HTTP tests, no DB).
- [ ] MongoDB GET/POST/DELETE integration with real running database passed.
- [ ] Pointer + keyboard + Undo + refresh persistence verified in browser.
- [ ] 3 or more **real**, reproducible AI errors detected, corrected, individually committed and documented.

**IMPORTANT:** Score and keyboard logic were checked independently in the kit authoring environment. No claim is made that Lighthouse, WCAG 2.2 AA, database persistence or whole project has passed on the user's Windows machine.
