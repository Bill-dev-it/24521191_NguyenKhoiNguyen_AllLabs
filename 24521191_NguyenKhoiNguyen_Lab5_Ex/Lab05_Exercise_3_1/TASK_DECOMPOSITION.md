# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 3.1 — Read-Only Browser Agent Tools with WebMCP

**Student:** Nguyen Khoi Nguyen — 24521191  
**Course:** Web Application Development (MSIS207)  
**Scope:** Exercise 3.1 (Lab05); Homework not included  
**Inheritance:** Exercise 2.2 frontend and server, plus Exercise 0.2 EVIDENCE_CLIPS data  
**Status:** IMPLEMENTATION KIT PREPARED; local installation, manual/real integration and Git verification PENDING.

## 1. Mandatory Strict 4-Stage Contract-First Loop

```mermaid
flowchart LR
    C[1 CONTRACT: API, schema, security] --> F[2 FAIL TEST: RED evidence]
    F --> I[3 IMPLEMENT: minimal code]
    I --> R[4 REFACTOR: preserve green tests]
    R --> V[Verify + document actual results]
```

This kit provides tests and code together for an automated handoff. **Do not claim historical RED tests were observed.** To demonstrate genuine Contract-First in the student environment, run tests before copying the implementation or use a new test of an unsupported case, capture real failing output, then fix it. Preserve existing code and commits.

## 2. Core contracts
- Tool `searchEvidenceClips` uses JSON Schema `inputSchema`, `player` bounded to 80 chars, `limit` 1..10.
- Returns only id, title, player, fpsTarget, source. Never return secrets, arbitrary HTML, or stored prompts.
- `annotations.readOnlyHint = true` and `untrustedContentHint = true`.
- Use React-maintained `use-webmcp-tool` hook. Modern browser API is `document.modelContext`, not removed `navigator.modelContext`.
- On unsupported browsers present a truthful fallback. Do not simulate tool registration success.

## 3. Milestone Breakdown

| Task ID | Description | Deliverables/Acceptance | Status |
| :--- | :--- | :--- | :---: |
| **M0.1** | Inherit Ex2.2 code and preserve routes | Independent project Ex3.1 | Pending |
| **M1.1** | Specify read-only JSON Schema and result whitelist | player, limit <=10, bounded fields | Pending |
| **M2.1** | Implement pure sample search | searchEvidenceClips, no network mutation | Pending |
| **M2.2** | Register read-only WebMCP tool | useWebMCP hook, readOnlyHint=true | Pending |
| **M3.1** | Show accessible tool panel on /agent-tools | Fallback when WebMCP unavailable | Pending |
| **M4.1** | Verify browser registration and cleanup | getTools + unmount; compatible browser required | Pending |
| **M4.2** | Tests, lint, build | Pure selector tests & inherited suites | Pending |
| **M5.1** | Update Markdown docs and commit | Evidence, WBS, audit, README | Pending |

## 4. Automated and Manual Verification Matrix

| Case | Method or expected behavior | Local status |
| --- | --- | --- |
| T01 | Case-insensitive pure search | **PENDING on student machine** |
| T02 | Limit enforcement | **PENDING on student machine** |
| T03 | No leaked extra fields | **PENDING on student machine** |
| T04 | No mutation of source list | **PENDING on student machine** |
| T05 | WebMCP registration via supported Chromium | **PENDING on student machine** |
| T06 | Tool removal on unmount / route change | **PENDING on student machine** |

**Kit-level verification:** 12 dependency-free pure Node tests across three exercises passed in the authoring environment; the specific local dependency-installed integration tests above remain Pending. This does not certify real Pusher/Firebase/WebMCP/MongoDB operation.

## 5. Evidence required
- Terminal: `npm run test`, `npm run lint`, `npm run build` (root), separate server tests (Ex2.2), timestamp and path.
- Chrome DevTools: mobile 375px, visible route, console, Network/WS if connected.
- Any WebMCP registration must be tested only in a browser that supports the experimental API.
- Capture real inputs, expected outputs, statuses, and full git commit hashes.
- Do not expose any auth tokens or server secrets in screenshots.

## 6. Git discipline
- Separate source, security/tests and documents commits. See root `GIT_COMMANDS.md`.
- Inspect `git status --short`, `git branch --show-current`, and intended paths before staging.
- Never rewrite existing history, force-push, stage `node_modules`, `dist`, `.env` or Firebase service account JSON.

## 7. Sprint 3 handoff
The integrated deliverable combines Ex2.1 room lifecycle, Ex2.2 stream + verified API, and Ex3.1/3.2 read/write agent tools with human gate. Do not mark Sprint 3 DONE until the real WebSocket and approval checks pass.
