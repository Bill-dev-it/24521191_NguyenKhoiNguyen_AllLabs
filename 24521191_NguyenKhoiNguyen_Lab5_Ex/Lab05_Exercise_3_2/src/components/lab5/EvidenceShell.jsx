import { Link } from "react-router";
import ThemeToggle from "./ThemeToggle.jsx";
import StateControls from "./StateControls.jsx";
import EvidenceGrid from "./EvidenceGrid.jsx";
import "../../lab5.css";

export default function EvidenceShell() {
  return (
    <main className="lab5-shell">
      <header className="lab5-header">
        <p className="lab5-eyebrow">
          LAB05 / EXERCISE 0.1
        </p>

        <h1>Pure Reducer & Split Context</h1>

        <p>
          React 19 application state architecture with
          independent state and dispatch consumers.
        </p>
      </header>

      <nav className="lab5-nav" aria-label="Workspace navigation">
        <Link to="/people">People Directory</Link>
        <Link to="/validation">Lab04 Validation</Link>
        <Link to="/chat">Realtime Chat</Link>
        <Link to="/agent-tools">Agent Tools</Link>
      </nav>

      <section className="lab5-card">
        <h2>Dispatch-Only Control</h2>
        <p>
          This button consumes AppDispatchContext without
          subscribing to AppStateContext.
        </p>
        <ThemeToggle />
      </section>

      <StateControls />

      <EvidenceGrid />
    </main>
  );
}

