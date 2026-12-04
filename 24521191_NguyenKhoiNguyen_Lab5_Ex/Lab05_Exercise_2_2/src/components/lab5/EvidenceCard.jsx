export default function EvidenceCard({ clip }) {
  return (
    <article className="evidence-card">
      <header>
        <p className="lab5-eyebrow">
          DEMONSTRATION RECORD
        </p>

        <h3>{clip.title}</h3>
      </header>

      <dl className="lab5-metrics">
        <div>
          <dt>Player Tag</dt>
          <dd>{clip.tag}</dd>
        </div>

        <div>
          <dt>Session</dt>
          <dd>{clip.stage}</dd>
        </div>

        <div>
          <dt>FPS Target</dt>
          <dd>{clip.fpsTarget}</dd>
        </div>

        <div>
          <dt>Stable ID</dt>
          <dd>{clip._id}</dd>
        </div>
      </dl>
    </article>
  );
}
