import { lazy, Suspense } from "react";
import { SMART_PEOPLE } from "./data/scientists.js";
import PersonSkeleton from "./components/PersonSkeleton.jsx";
import "./App.css";

// Exercise 1.1 — Dynamic import
const PersonDetail = lazy(() =>
  import("./components/PersonDetail.jsx")
);

export default function App() {
  const selectedPerson = SMART_PEOPLE[0];

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">
          WEB APPLICATION DEVELOPMENT / LAB04
        </p>

        <h1>People Directory</h1>

        <p>
          React 19 performance and resiliency
          through lazy loading and Suspense.
        </p>
      </header>

      <div className="workspace">
        <aside
          className="directory-panel"
          aria-labelledby="directory-heading"
        >
          <h2 id="directory-heading">
            Available People
          </h2>

          <ul>
            {SMART_PEOPLE.map((person) => (
              <li key={person.id}>
                {person.name}
              </li>
            ))}
          </ul>
        </aside>

        <section
          className="detail-region"
          aria-labelledby="detail-heading"
        >
          <h2 id="detail-heading">
            Selected Profile
          </h2>

          <Suspense fallback={<PersonSkeleton />}>
            <PersonDetail person={selectedPerson} />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
