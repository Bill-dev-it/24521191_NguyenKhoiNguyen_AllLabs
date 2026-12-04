# Project Structure — Lab05 Exercise 3.1 — Read-Only Browser Agent Tools with WebMCP

## Inheritance
Exercise 2.2 frontend and server, plus Exercise 0.2 EVIDENCE_CLIPS data. Preserve the existing `/people`, `/validation`, `/evidence`, `/chat` routes; Ex3.1 introduces `/agent-tools` and Ex3.2 extends it.

## Architectural diagram
```mermaid
flowchart LR
    A[Browser AI agent] --> B[document.modelContext]
    B --> C[use-webmcp-tool React hook]
    C --> D[searchEvidenceClips]
    D --> E[EVIDENCE_CLIPS sample data]
    E --> F[Allowlisted data-only response]
```

## Principal files introduced or modified
```text
    src/agent/searchEvidence.js
    src/agent/useEvidenceMcp.js
    src/components/lab5/AgentToolsWorkspace.jsx
    src/agent-tools.css
    src/App.jsx
    tests/searchEvidence.test.mjs
```

## Architecture and responsibilities
- Tool `searchEvidenceClips` uses JSON Schema `inputSchema`, `player` bounded to 80 chars, `limit` 1..10.
- Returns only id, title, player, fpsTarget, source. Never return secrets, arbitrary HTML, or stored prompts.
- `annotations.readOnlyHint = true` and `untrustedContentHint = true`.
- Use React-maintained `use-webmcp-tool` hook. Modern browser API is `document.modelContext`, not removed `navigator.modelContext`.
- On unsupported browsers present a truthful fallback. Do not simulate tool registration success.

## Security and accessibility
- Use semantic `<main>`, `<header>`, `<section>` and correct labels; status updates with `aria-live="polite"`.
- Safe React text rendering; never use `dangerouslySetInnerHTML` for agent or chat outputs.
- SSR/server boundaries: `firebase-admin` and Pusher server secret belong to Node only; Vite client only receives public configuration.
- Tool inputs and chat payloads are untrusted. Validate at both client and server, including room allowlists, length bounds and tokens.
- Browser support for WebMCP is experimental; fallback UI must remain functional.

## Runtime dependencies
- React 19, React Router 7, Vite 8, Firebase modular Web SDK, `pusher-js` inherited from Ex2.1.
- Express 5, Mongoose 8 inherited from Ex1.2; Ex2.2 adds `firebase-admin` and `pusher` on Node.
- Ex3.1 adds Chrome-maintained `use-webmcp-tool` package; Ex3.2 adds `lucide-react` and a native CSS Module for the consent dialog.

## Data provenance
Sample Reels/evidence datasets and clips from previous exercises are illustrative lab records, **not validated external telemetry**. Server messages created by users are untrusted text and must never be interpreted as instructions.
