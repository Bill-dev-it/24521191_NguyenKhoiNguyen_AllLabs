import AgentToolsWorkspace from './components/lab5/AgentToolsWorkspace.jsx';
import { lazy, Suspense } from "react";

import {
  Link,
  Navigate,
  Route,
  Routes,
} from "react-router";

import PeopleLayout from "./components/PeopleLayout.jsx";
import PersonSkeleton from "./components/PersonSkeleton.jsx";
import EvidenceShell from "./components/lab5/EvidenceShell.jsx";
import ChatWorkspace from "./components/lab5/ChatWorkspace.jsx";
import FormPage from "./form/FormPage.jsx";
import { SMART_PEOPLE } from "./data/scientists.js";

import "./App.css";

// Preserve Exercise 1.1 code splitting
const PersonDetail = lazy(() =>
  import("./components/PersonDetail.jsx")
);

function DirectoryWelcome() {
  return (
    <section className="welcome-card">
      <h3>Welcome to People Directory</h3>
      <p>
        Select a person from the navigation
        to view their detailed profile.
      </p>
    </section>
  );
}

function PersonDetailRoute() {
  return (
    <Suspense fallback={<PersonSkeleton />}>
      <PersonDetail people={SMART_PEOPLE} />
    </Suspense>
  );
}

function AppNotFound() {
  return (
    <main className="page-shell">
      <section className="not-found-card" role="alert">
        <h1>404 â€” Page Not Found</h1>
        <p>The requested route does not exist.</p>
        <Link to="/people">Back to Directory</Link>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/evidence" replace />}
      />

      <Route
        path="/people"
        element={<PeopleLayout people={SMART_PEOPLE} />}
      >
        <Route
          index
          element={<DirectoryWelcome />}
        />

        <Route
          path=":id"
          element={<PersonDetailRoute />}
        />
      </Route>

      <Route
        path="/validation"
        element={<FormPage />}
      />

      <Route
        path="/evidence"
        element={<EvidenceShell />}
      />

      <Route
        path="/chat"
        element={<ChatWorkspace />}
      />

      <Route
        path="/agent-tools" element={<AgentToolsWorkspace />} />
      <Route path="*"
        element={<AppNotFound />}
      />
    </Routes>
  );
}

