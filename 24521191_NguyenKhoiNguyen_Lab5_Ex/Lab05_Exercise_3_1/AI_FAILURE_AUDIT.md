# AI Failure Audit — Lab05 Exercise 3.1 — Read-Only Browser Agent Tools with WebMCP

## 1. Audit scope
This log distinguishes confirmed defects from *potential AI-generated failure modes*. A conceptual risk is **not evidence that an AI made that mistake**. Add the source prompt, error log, fix commit, and screenshot only when the error actually occurs.

## 2. Expected vs. actual implementation
| Dimension | Contract | Kit implementation | Real-world status |
| --- | --- | --- | --- |
| Core functionality | Read-Only Browser Agent Tools with WebMCP | Patches and automated tests prepared | Pending local execution |
| Inheritance | Exercise 2.2 frontend and server, plus Exercise 0.2 EVIDENCE_CLIPS data | RUN_ONCE scaffolds from current projects | Pending local execution |
| Automated tests | All applicable tests pass | Pure Node subtests checked in authoring environment | Pending full project test |
| External services | Must use actual credentials/services | Not supplied; no credential fabrication | Pending integration |

## 3. Potential failure modes to inspect (not observed failures)
| ID | Classification | Root cause / impact | Prevention |
| --- | --- | --- | --- |
| AF-01 | Potential risk, not a claimed observed AI failure | Slide WebMCP navigator.modelContext is obsolete | Prevent through contract, tests and explicit verification |
| AF-02 | Potential risk, not a claimed observed AI failure | Deprecated unregisterTool method must not be used | Prevent through contract, tests and explicit verification |
| AF-03 | Potential risk, not a claimed observed AI failure | Trusting arbitrary descriptions as agent instructions causes prompt injection | Prevent through contract, tests and explicit verification |
| AF-04 | Potential risk, not a claimed observed AI failure | False pass if browser lacks experimental WebMCP support | Prevent through contract, tests and explicit verification |

## 4. Observed issue log (append ONLY real failures)
| ID | Date | Prompt/AI suggestion | Reproduction | Root cause | Actual fix | Commit | Re-test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| None yet | — | — | — | — | — | — | — |

## 5. Verification protocol
- Red/green lifecycle: record genuine failing/green outputs; never fabricate timing, error codes or commit hash.
- Browser: capture network request, console and accessible UI states.
- Auth: verify missing/invalid tokens rejected, role and sender derived only from verified claims.
- Change Streams: replica set required; check stream event and Pusher publish with actual credentials.
- Agent: ensure unauthorized/post-cancellation call cannot mutate state.

## 6. Lessons / limits
- API drafts can change, so cross-check current Chrome/WebMCP docs before installation and handoff.
- Automated static tests cannot prove live sockets, Firebase login or human consent in browser.
- This is an academic demo, not a production authorization, scaling or monitoring system.
