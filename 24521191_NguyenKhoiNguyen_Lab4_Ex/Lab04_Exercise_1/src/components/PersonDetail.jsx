export default function PersonDetail({ person }) {
  if (!person) {
    return (
      <p role="alert">
        Person information is unavailable.
      </p>
    );
  }

  return (
    <article
      className="detail-panel"
      aria-labelledby="person-title"
    >
      <header className="detail-header">
        <p className="eyebrow">PERSON DOSSIER</p>
        <h3 id="person-title">{person.name}</h3>
        <p>Scientist & Pioneer Directory</p>
      </header>

      <dl className="profile-details">
        <div>
          <dt>Record ID</dt>
          <dd>{person.id}</dd>
        </div>

        <div>
          <dt>Age</dt>
          <dd>{person.age}</dd>
        </div>

        <div>
          <dt>IQ (Lab03 sample data)</dt>
          <dd>{person.iq}</dd>
        </div>
      </dl>
    </article>
  );
}
