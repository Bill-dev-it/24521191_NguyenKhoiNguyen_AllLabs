import { Link } from "react-router";
import { useEvidenceMcp } from "../../agent/useEvidenceMcp.js";
import { searchEvidenceClips } from "../../agent/searchEvidence.js";
import { EVIDENCE_CLIPS } from "../../data/evidenceClips.js";
import "../../agent-tools.css";

export default function AgentToolsWorkspace() {
  const { supported, registered, error } = useEvidenceMcp();
  const sample = searchEvidenceClips(EVIDENCE_CLIPS, { player: "TanVuu", limit: 3 });
  return (
    <main className="agent-shell">
      <header>
        <p className="agent-eyebrow">LAB05 / EXERCISE 3.1</p>
        <h1>Agentic Evidence Tools</h1>
        <p>Same accessible UI and pure search service for people and browser agents.</p>
        <nav><Link to="/evidence">Evidence Dashboard</Link> · <Link to="/chat">Chat</Link></nav>
      </header>
      <section className="agent-panel" aria-labelledby="tool-read-title">
        <h2 id="tool-read-title">searchEvidenceClips — Read only</h2>
        <p role="status">WebMCP: {!supported ? "Unavailable in this browser" : registered ? "Registered" : "Not registered"}</p>
        {error && <p role="alert">Tool registration failed: {error.message}</p>}
        <p>Tool registration uses document.modelContext through the official React hook. No legacy navigator API.</p>
        <h3>Accessible example results (TanVuu)</h3>
        <ul>{sample.clips.map((clip) => <li key={clip.id}>{clip.title} — {clip.player}</li>)}</ul>
      </section>
    </main>
  );
}
