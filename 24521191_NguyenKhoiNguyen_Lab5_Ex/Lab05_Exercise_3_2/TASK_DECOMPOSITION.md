# Task Decomposition & Contract-First Roadmap — Lab05 Exercise 3.2 — Human-in-the-Loop Agent Consent & Security Metadata

**Student:** Nguyen Khoi Nguyen — 24521191  
**Course:** Web Application Development (MSIS207)  
**Scope:** Exercise 3.2 (Lab05); Homework not included  
**Inheritance:** Exercise 3.1 WebMCP read tools and Exercise 2.2 Firebase-token secured Chat API  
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
- Tool `sendSupportMessage` registers only while authenticated. It accepts validated `{roomId,message}` and must not make any POST without a separate human approval click.
- Because current WebMCP `execute(input,{signal})` does not expose the old slide `client.requestUserInteraction()`, use the app native `<dialog>` as a required consent gate.
- The tool is consequential (`annotations.consequentialHint=true`); `AbortSignal` cancels pending requests.
- The server *also* verifies Firebase ID token and re-derives senderUid, so UI approval cannot replace backend authorization.
- `public/llms.txt` describes tools and policies but **does not** grant rights or authenticate agents.
- Keep the existing React 19 architecture. Native CSS Modules and lucide-react replace need for legacy styles/icons; do not install React 9 or deprecated dependencies.

## 3. Milestone Breakdown

| Task ID | Description | Deliverables/Acceptance | Status |
| :--- | :--- | :--- | :---: |
| **M0.1** | Inherit Ex3.1 independent project | Existing source preserved | Pending |
| **M1.1** | Define human permission contract | Explicit human click; denied means zero POST | Pending |
| **M1.2** | Implement pure validation & consent gate | validateAgentMessage and executeWithConsent | Pending |
| **M2.1** | Create native accessible modal provider | dialog, focus, Escape, Cancel, Approve | Pending |
| **M2.2** | Register mutating tool only when authenticated | sendSupportMessage via useWebMCP | Pending |
| **M3.1** | Server verifies token after client approval | Shared requestChat service; no client-trusted identity | Pending |
| **M3.2** | Publish root llms.txt | Schema, safety, data provenance, caveats | Pending |
| **M4.1** | Unit tests denial, cancellation, validation | Zero POST before approval, abort support | Pending |
| **M4.2** | Manual WebMCP origin trial test | Confirm modal shown and user can reject | Pending |
| **M5.1** | Update docs and atomic commits | AI audit, WBS, verified checks | Pending |

## 4. Automated and Manual Verification Matrix

| Case | Method or expected behavior | Local status |
| --- | --- | --- |
| T01 | Bad rooms/oversized text blocked | **PENDING on student machine** |
| T02 | No API POST after user rejection | **PENDING on student machine** |
| T03 | API POST exactly once after user approval | **PENDING on student machine** |
| T04 | Cancellation blocks POST | **PENDING on student machine** |
| T05 | Missing Firebase sign-in disables mutation tool | **PENDING on student machine** |
| T06 | WebMCP is gracefully unavailable without browser support | **PENDING on student machine** |
| T07 | No browser JS secrets or credentials committed | **PENDING on student machine** |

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
