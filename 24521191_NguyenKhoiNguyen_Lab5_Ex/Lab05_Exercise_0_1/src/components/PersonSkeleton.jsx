export default function PersonSkeleton() {
  return (
    <article
      className="detail-panel skeleton-panel"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading person details"
    >
      <p className="loading-label">
        Loading person details...
      </p>

      <div className="skeleton-content" aria-hidden="true">
        <div className="skeleton-line skeleton-title" />
        <div className="skeleton-line skeleton-text" />
        <div className="skeleton-line skeleton-text" />
        <div className="skeleton-line skeleton-short" />
      </div>
    </article>
  );
}
