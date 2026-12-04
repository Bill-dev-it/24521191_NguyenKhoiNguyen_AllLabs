# Project Structure — Lab05 Exercise 3.2 — Human-in-the-Loop Agent Consent & Security Metadata

## Inheritance
Exercise 3.1 WebMCP read tools and Exercise 2.2 Firebase-token secured Chat API. Preserve the existing `/people`, `/validation`, `/evidence`, `/chat` routes; Ex3.1 introduces `/agent-tools` and Ex3.2 extends it.

## Architectural diagram
```mermaid
sequenceDiagram
    participant Agent as Browser agent
    participant Tool as sendSupportMessage tool
    participant User as Human confirmation dialog
    participant API as Express API
    participant DB as MongoDB
    Agent->>Tool: Execute(roomId,message)
    Tool->>Tool: Validate + bound size
    Tool->>User: Show inert text, ask approval
    alt User rejects or signal aborts
        User-->>Tool: reject
        Tool-->>Agent: cancelled / no request
    else User approves
        User-->>Tool: approve
        Tool->>API: POST with Firebase ID token
        API->>API: Verify ID token, derive senderUid
        API->>DB: Insert Message
        API-->>Tool: 201 saved message
    end
```

## Principal files introduced or modified
```text
    src/agent/validateAgentMessage.js
    src/agent/useSupportMcp.js
    src/consent/ConsentContext.js
    src/consent/ConsentProvider.jsx
    src/consent/consent.module.css
    src/components/lab5/SupportAgentTools.jsx
    src/components/lab5/AgentToolsWorkspace.jsx
    src/main.jsx
    public/llms.txt
    tests/agentConsent.test.mjs
```

## Architecture and responsibilities
- Tool `sendSupportMessage` registers only while authenticated. It accepts validated `{roomId,message}` and must not make any POST without a separate human approval click.
- Because current WebMCP `execute(input,{signal})` does not expose the old slide `client.requestUserInteraction()`, use the app native `<dialog>` as a required consent gate.
- The tool is consequential (`annotations.consequentialHint=true`); `AbortSignal` cancels pending requests.
- The server *also* verifies Firebase ID token and re-derives senderUid, so UI approval cannot replace backend authorization.
- `public/llms.txt` describes tools and policies but **does not** grant rights or authenticate agents.
- Keep the existing React 19 architecture. Native CSS Modules and lucide-react replace need for legacy styles/icons; do not install React 9 or deprecated dependencies.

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
