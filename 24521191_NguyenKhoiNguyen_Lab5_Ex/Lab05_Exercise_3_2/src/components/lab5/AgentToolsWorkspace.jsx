import { Link } from "react-router";
import { useEvidenceMcp } from "../../agent/useEvidenceMcp.js";
import { searchEvidenceClips } from "../../agent/searchEvidence.js";
import { EVIDENCE_CLIPS } from "../../data/evidenceClips.js";
import FirebaseAuthPanel from "./FirebaseAuthPanel.jsx";
import SupportAgentTools from "./SupportAgentTools.jsx";
import "../../agent-tools.css";

export default function AgentToolsWorkspace() {
  const { supported, registered, error } = useEvidenceMcp();
  const sample = searchEvidenceClips(EVIDENCE_CLIPS, { player: "TanVuu", limit: 3 });
  return (
    <main className="agent-shell">
      <header>
        <p className="agent-eyebrow">LAB05 / EXERCISE 3.2</p>
        <h1>Agentic Evidence and Consent</h1>
        <p>Read-only discovery plus explicitly approved server-verified public message posting.</p>
        <nav><Link to="/evidence">Evidence Dashboard</Link> · <Link to="/chat">Chat</Link></nav>
      </header>
      <section className="agent-panel" aria-labelledby="read-tool-title">
        <h2 id="read-tool-title">searchEvidenceClips — Read only</h2>
        <p role="status">{!supported ? "WebMCP unavailable" : registered ? "Registered" : "Not registered"}</p>
        {error && <p role="alert">{error.message}</p>}
        <ul>{sample.clips.map((clip) => <li key={clip.id}>{clip.title} — {clip.player}</li>)}</ul>
      </section>
      <section className="agent-panel"><FirebaseAuthPanel /></section>
      <SupportAgentTools />
    </main>
  );
}
