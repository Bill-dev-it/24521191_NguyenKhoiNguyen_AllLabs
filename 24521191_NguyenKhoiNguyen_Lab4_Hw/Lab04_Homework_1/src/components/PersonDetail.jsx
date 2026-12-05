import { Link, useParams } from "react-router";

export default function PersonDetail({ people }) {
  const { id } = useParams();

  // Stable ID lookup from inherited Lab03 dataset
  const person = people.find((p) => p.id === id);

  // Explicit invalid-ID boundary
  if (!person) {
    return (
      <section className="not-found-card" role="alert">
        <h3>404: Person Not Found</h3>

        <p>
          No person matches the ID: <code>{id}</code>
        </p>

        <Link to="/people">
          Back to People Directory
        </Link>
      </section>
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
          <dt>Name</dt>
          <dd>{person.name}</dd>
        </div>

        <div>
          <dt>Role</dt>
          <dd>
            {person.role ??
              "Not available in Lab03 dataset"}
          </dd>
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
