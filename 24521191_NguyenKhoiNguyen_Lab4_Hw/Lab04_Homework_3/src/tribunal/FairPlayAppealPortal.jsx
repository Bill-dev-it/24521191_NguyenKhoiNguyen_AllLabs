import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { fetchDossiers } from './tribunalApi.js';
import './tribunal.css';

export default function FairPlayAppealPortal() {
  const [dossiers, setDossiers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    fetchDossiers(controller.signal).then(({ dossiers: items }) => setDossiers(items))
      .catch((reason) => { if (reason.name !== 'AbortError') setError(reason.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  return <main className="tribunal-shell">
    <header className="tribunal-header"><p className="tribunal-kicker">LAB04 / HOMEWORK 03</p>
      <h1>Esports Fair-Play Tribunal</h1>
      <p>Transparent review, evidence-based appeals and a deadline-aware submission workflow.</p>
      <nav aria-label="Homework routes"><Link to="/swipe">Swipe Deck</Link> · <Link to="/gallery">Photo Gallery</Link></nav>
    </header>
    <section aria-labelledby="dossiers-title" className="tribunal-panel">
      <h2 id="dossiers-title">Player dossiers</h2>
      <p className="tribunal-hint">The Himass and TanVuu cases contain synthetic classroom data, not real allegations or disciplinary records.</p>
      {loading && <p role="status">Loading dossiers…</p>}
      {error && <p role="alert">Backend unavailable: {error}. Start MongoDB and the Homework 3 Express server.</p>}
      {!loading && !error && <ul className="dossier-cards">
        {dossiers.map((dossier) => <li key={dossier.playerID}><article>
          <p className="tribunal-kicker">{dossier.caseID}</p>
          <h3>{dossier.displayName}</h3><p>{dossier.team}</p>
          <p>Appeal closes <time dateTime={dossier.dueAt}>{new Date(dossier.dueAt).toLocaleString()}</time></p>
          <Link className="appeal-primary" to={`/dossier/${dossier.playerID}`}>Review case</Link>
        </article></li>)}
      </ul>}
    </section>
  </main>;
}
