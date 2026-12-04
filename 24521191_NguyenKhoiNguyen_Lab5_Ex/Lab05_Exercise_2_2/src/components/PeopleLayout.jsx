import { NavLink, Outlet } from "react-router";

export default function PeopleLayout({ people }) {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">
          LAB04 / REACT ROUTER V7
        </p>

        <h1>People Directory</h1>

        <p>
          Responsive Master-Detail Architecture
        </p>

        <NavLink
          to="/validation"
          className="form-back-link"
        >
          Open Validation Form
        </NavLink>
      </header>

      <div className="workspace">
        <aside
          className="directory-panel"
          aria-labelledby="directory-heading"
        >
          <h2 id="directory-heading">
            People
          </h2>

          <nav aria-label="People directory">
            <ul className="person-nav">
              {people.map((person) => (
                <li key={person.id}>
                  <NavLink
                    to={`/people/${person.id}`}
                    className={({ isActive }) =>
                      isActive
                        ? "person-link active-link"
                        : "person-link"
                    }
                  >
                    {person.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <section
          className="detail-region"
          aria-labelledby="detail-heading"
        >
          <h2 id="detail-heading">
            Person Profile
          </h2>

          <Outlet />
        </section>
      </div>
    </main>
  );
}
