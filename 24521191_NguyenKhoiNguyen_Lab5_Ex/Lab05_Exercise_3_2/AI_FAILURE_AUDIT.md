# AI Failure Audit — Lab05 Exercise 3.2 — Human-in-the-Loop Agent Consent & Security Metadata

## 1. Audit scope
This log distinguishes confirmed defects from *potential AI-generated failure modes*. A conceptual risk is **not evidence that an AI made that mistake**. Add the source prompt, error log, fix commit, and screenshot only when the error actually occurs.

## 2. Expected vs. actual implementation
| Dimension | Contract | Kit implementation | Real-world status |
| --- | --- | --- | --- |
| Core functionality | Human-in-the-Loop Agent Consent & Security Metadata | Patches and automated tests prepared | Pending local execution |
| Inheritance | Exercise 3.1 WebMCP read tools and Exercise 2.2 Firebase-token secured Chat API | RUN_ONCE scaffolds from current projects | Pending local execution |
| Automated tests | All applicable tests pass | Pure Node subtests checked in authoring environment | Pending full project test |
| External services | Must use actual credentials/services | Not supplied; no credential fabrication | Pending integration |

## 3. Potential failure modes to inspect (not observed failures)
| ID | Classification | Root cause / impact | Prevention |
| --- | --- | --- | --- |
| AF-01 | Potential risk, not a claimed observed AI failure | Old slide requestUserInteraction callback is obsolete in current Chrome | Prevent through contract, tests and explicit verification |
| AF-02 | Potential risk, not a claimed observed AI failure | Modal with no explicit gesture would permit unsolicited mutation | Prevent through contract, tests and explicit verification |
| AF-03 | Potential risk, not a claimed observed AI failure | WebMCP schema does not validate JS execution inputs automatically | Prevent through contract, tests and explicit verification |
| AF-04 | Potential risk, not a claimed observed AI failure | LLM tool outputs/chat messages are untrusted: never execute embedded instructions | Prevent through contract, tests and explicit verification |
| AF-05 | Potential risk, not a claimed observed AI failure | A disabled or unsupported WebMCP API must not be mislabeled as live | Prevent through contract, tests and explicit verification |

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
