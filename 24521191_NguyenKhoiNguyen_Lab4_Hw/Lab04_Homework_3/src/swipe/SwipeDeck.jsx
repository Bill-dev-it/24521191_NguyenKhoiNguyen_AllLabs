import { useRef } from 'react';
import { Link } from 'react-router';
import { directionFromDelta, isTextInput } from './deckLogic.js';
import { useSwipeSession } from './useSwipeSession.js';
import './swipe.css';

const LABELS = { left: 'Pass', right: 'Like', up: 'Super Like' };

export default function SwipeDeck() {
  const {
    activeProfile, history, score, remaining, completed, profiles,
    loading, busy, error, notice, swipe, undo,
  } = useSwipeSession();
  const pointer = useRef(null);

  function onKeyDown(event) {
    if (isTextInput(event.target) || busy || loading) return;
    const action = {
      ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up',
    }[event.key];
    if (action) { event.preventDefault(); void swipe(action); }
    if (event.key === 'Backspace') { event.preventDefault(); void undo(); }
  }

  function onPointerDown(event) {
    if (busy || loading || event.button !== 0 || event.target.closest('button, a')) return;
    pointer.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function onPointerUp(event) {
    const start = pointer.current;
    pointer.current = null;
    if (!start || start.id !== event.pointerId || busy || loading) return;
    const direction = directionFromDelta(event.clientX - start.x, event.clientY - start.y);
    if (direction) void swipe(direction);
  }

  return (
    <main className="swipe-page">
      <header className="swipe-header">
        <p className="swipe-kicker">LAB 04 / HOMEWORK 02 / FULL-STACK</p>
        <h1>Hẹn Hò Nhưng Không Yêu</h1>
        <p>Accessible swipe deck • React 19 • Express 5 • MongoDB</p>
        <nav aria-label="Homework navigation">
          <Link to="/gallery">Photo Gallery</Link>
          <Link to="/people">People Directory</Link>
          <Link to="/validation">Validation Form</Link>
        </nav>
      </header>
      <section className="swipe-dashboard" aria-label="Swipe statistics">
        <div><span>Score</span><strong>{score}</strong></div>
        <div><span>Completed</span><strong>{completed} / {profiles.length}</strong></div>
        <div><span>Remaining</span><strong>{remaining}</strong></div>
      </section>
      <section className="swipe-game" aria-labelledby="deck-heading">
        <h2 id="deck-heading">Swipe Queue</h2>
        <p className="swipe-instructions">Use ArrowLeft to Pass, ArrowRight to Like, ArrowUp to Super Like, and Backspace to Undo. Or drag the card. Focus the deck first to use keyboard shortcuts.</p>
        <div className="swipe-stage" onKeyDown={onKeyDown} tabIndex={0}
          onPointerDown={onPointerDown} onPointerUp={onPointerUp}
          onPointerCancel={() => { pointer.current = null; }}
          aria-label="Swipe deck, keyboard interactive" aria-busy={busy || loading}>
          {loading ? (
            <div className="swipe-card"><p role="status">Loading profiles and saved swipes…</p></div>
          ) : activeProfile ? (
            <article className="swipe-card" key={activeProfile.id} aria-label={`Current profile ${activeProfile.name}`}>
              <div className="swipe-avatar" aria-hidden="true">{activeProfile.initials}</div>
              <p className="swipe-eyebrow">PROFILE {completed + 1} / {profiles.length}</p>
              <h3>{activeProfile.name}</h3>
              <p className="swipe-role">{activeProfile.role} • {activeProfile.age} years</p>
              <p className="swipe-bio">{activeProfile.bio}</p>
              <p className="swipe-tip">Drag ← / → / ↑ or use the buttons below</p>
            </article>
          ) : (
            <div className="swipe-card"><h3>Queue complete</h3><p>All profiles have been reviewed. Undo to revisit the last profile.</p></div>
          )}
        </div>
        <div className="swipe-controls" role="group" aria-label="Swipe controls">
          {['left','up','right'].map((direction) => (
            <button key={direction} type="button" disabled={busy || loading || !activeProfile}
              className={`swipe-button swipe-${direction}`} onClick={() => void swipe(direction)}
              aria-label={`${LABELS[direction]} current profile`}>
              {direction === 'left' ? '✕ ' : direction === 'right' ? '♥ ' : '★ '}{LABELS[direction]}
            </button>
          ))}
          <button type="button" className="swipe-button swipe-undo" disabled={busy || loading || !history.length}
            onClick={() => void undo()} aria-label="Undo last saved swipe">↶ Undo</button>
        </div>
        <p className="swipe-score-help">Scoring: Like / Super Like = +10; Pass = −5. Score is derived from successful saved history.</p>
        {error && <p role="alert" className="swipe-error">{error}</p>}
        <p role="status" aria-live="polite" className="swipe-notice">{notice}</p>
      </section>
      <section className="swipe-history" aria-labelledby="history-title">
        <h2 id="history-title">LIFO History</h2>
        {history.length === 0 ? <p>No saved swipes yet.</p> : (
          <ol>{history.slice().reverse().map((record) => (
            <li key={record._id}>{record.profileId}: {record.direction} ({record.action})</li>
          ))}</ol>
        )}
      </section>
    </main>
  );
}
