const FIELD_LABELS = {
  fullName: "Full Name",
  email: "Email Address",
  message: "Message",
};

export default function ShowData({ data }) {
  return (
    <section
      className="inspector-panel"
      aria-labelledby="inspector-heading"
    >
      <h2 id="inspector-heading">
        Submitted Data Inspector
      </h2>

      <p className="form-success" role="status">
        Form submitted successfully.
      </p>

      <dl className="inspector-list">
        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="inspector-row">
            <dt>{FIELD_LABELS[key] ?? key}</dt>
            <dd>{String(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
