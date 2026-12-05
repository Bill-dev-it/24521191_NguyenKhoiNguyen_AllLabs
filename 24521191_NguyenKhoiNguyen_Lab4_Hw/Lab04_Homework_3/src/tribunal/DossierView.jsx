import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { computeDisproportionality, isValidPlayerID } from '../../shared/tribunalContracts.mjs';
import { AppealForm, AppealFormProvider } from './AppealForm.jsx';
import { fetchDossier } from './tribunalApi.js';
import { useAppealSlaTimer } from './useAppealSlaTimer.js';
import './tribunal.css';

function SlaCountdown({ dueAt, timer }) {
  return <div className="tribunal-sla" aria-label="Appeal submission deadline">
    <h3>Appeal service-level deadline</h3>
    <p className="tribunal-clock" aria-live="off" aria-label={`Time remaining ${timer.display}`}>{timer.display}</p>
    <p className="tribunal-hint">UTC deadline: <time dateTime={dueAt}>{new Date(dueAt).toUTCString()}</time></p>
    {timer.expired && <p role="status">Appeal deadline expired.</p>}
    {timer.syncError && <p className="tribunal-hint" role="status">{timer.syncError}</p>}
  </div>;
}

function DossierContent({ dossier, latestAppeal, serverNow, onSubmitted }) {
  const matrix = useMemo(() => computeDisproportionality(dossier), [dossier]);
  const timer = useAppealSlaTimer(dossier.dueAt, serverNow);
  const closed = dossier.status !== 'open' || timer.expired;
  return <>
    <section className="tribunal-panel" aria-labelledby="case-heading">
      <p className="tribunal-kicker">{dossier.caseID} · {dossier.status}</p>
      <h2 id="case-heading">{dossier.displayName} — Case dossier</h2>
      <dl className="dossier-facts">
        <div><dt>Team</dt><dd>{dossier.team}</dd></div>
        <div><dt>Allegation under appeal</dt><dd>{dossier.allegation}</dd></div>
        <div><dt>Review summary</dt><dd>{dossier.reviewSummary}</dd></div>
        <div><dt>Matches reviewed</dt><dd>{dossier.matchesReviewed}</dd></div>
        <div><dt>Flagged matches</dt><dd>{dossier.flaggedMatches}</dd></div>
        <div><dt>Penalties issued</dt><dd>{dossier.penaltiesIssued}</dd></div>
      </dl>
    </section>
    <section className="tribunal-panel" aria-labelledby="matrix-heading">
      <h2 id="matrix-heading">Disproportionality analysis</h2>
      {matrix ? <div className="tribunal-table-wrap"><table>
        <caption>Derived demo metrics per 100 reviewed matches; threshold ratio 1.50</caption>
        <thead><tr><th scope="col">Player rate</th><th scope="col">Peer median</th><th scope="col">Rate ratio</th><th scope="col">Flag</th></tr></thead>
        <tbody><tr><td>{matrix.ratePer100.toFixed(2)}</td><td>{matrix.peerRate.toFixed(2)}</td><td>{matrix.ratio.toFixed(2)}×</td><td>{matrix.flagged ? 'Review recommended' : 'Below threshold'}</td></tr></tbody>
      </table></div> : <p>Matrix cannot be computed: source metrics are invalid.</p>}
      <p className="tribunal-hint">This diagnostic ratio is not evidence of misconduct or a statistical fairness verdict; demo data only.</p>
    </section>
    <section className="tribunal-panel" aria-labelledby="appeal-heading">
      <h2 id="appeal-heading">Appeal and SLA</h2>
      <SlaCountdown dueAt={dossier.dueAt} timer={timer} />
      {latestAppeal && <p role="status" className="tribunal-success">Latest saved appeal: {latestAppeal.status} · {new Date(latestAppeal.submittedAt).toLocaleString()}</p>}
      <AppealFormProvider key={dossier.playerID} playerID={dossier.playerID} disabled={closed} onSubmitted={onSubmitted}>
        <AppealForm />
      </AppealFormProvider>
    </section>
  </>;
}

export default function DossierView() {
  const { playerID = '' } = useParams();
  const normalizedID = playerID.toLowerCase();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [latestAppeal, setLatestAppeal] = useState(null);

  useEffect(() => {
    if (!isValidPlayerID(normalizedID)) return;
    const controller = new AbortController();
    setLoading(true);
    setRecord(null);
    setLatestAppeal(null);
    setError('');
    fetchDossier(normalizedID, controller.signal)
      .then((payload) => { setRecord(payload); setLatestAppeal(payload.latestAppeal); setError(''); })
      .catch((reason) => { if (reason.name !== 'AbortError') setError(reason.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [normalizedID]);

  if (!isValidPlayerID(normalizedID)) return <main className="tribunal-shell"><h1>404 — Dossier not found</h1><Link to="/dossiers">View dossiers</Link></main>;
  return <main className="tribunal-shell">
    <header className="tribunal-header"><p className="tribunal-kicker">LAB04 / HOMEWORK 03</p>
      <h1>Fair-Play Appeal Review</h1><nav aria-label="Dossier navigation">
        <Link to="/dossiers">All dossiers</Link> · <Link to="/dossier/himass">Himass</Link> · <Link to="/dossier/tanvuu">TanVuu</Link>
      </nav></header>
    {loading && <p role="status">Loading secure case information…</p>}
    {error && <p className="appeal-api-error" role="alert">{error}</p>}
    {!loading && !error && record?.dossier?.playerID === normalizedID && <DossierContent dossier={record.dossier} serverNow={record.serverNow} latestAppeal={latestAppeal} onSubmitted={setLatestAppeal} />}
  </main>;
}
