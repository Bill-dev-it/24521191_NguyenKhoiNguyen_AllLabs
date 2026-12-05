import { lazy, Suspense } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router';
import PeopleLayout from './components/PeopleLayout.jsx';
import PersonSkeleton from './components/PersonSkeleton.jsx';
import FormPage from './form/FormPage.jsx';
import PhotoGalleryLayout from './gallery/PhotoGalleryLayout.jsx';
import SwipeDeck from './swipe/SwipeDeck.jsx';
import { SMART_PEOPLE } from './data/scientists.js';
import FairPlayAppealPortal from './tribunal/FairPlayAppealPortal.jsx';
import DossierView from './tribunal/DossierView.jsx';
import './App.css';

const PersonDetail = lazy(() => import('./components/PersonDetail.jsx'));
function DirectoryWelcome() {
  return <section className="welcome-card"><h3>Welcome to People Directory</h3><p>Select a person from navigation to view a profile.</p><p><Link to="/gallery">Open Photo Gallery</Link></p><p><Link to="/swipe">Open Swipe Deck</Link></p></section>;
}
function PersonDetailRoute() {
  return <Suspense fallback={<PersonSkeleton />}><PersonDetail people={SMART_PEOPLE} /></Suspense>;
}
function AppNotFound() {
  return <main className="page-shell"><section className="not-found-card" role="alert"><h1>404 â€” Page Not Found</h1><p>The requested route does not exist.</p><Link to="/swipe">Go to Swipe Deck</Link></section></main>;
}
export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/swipe" replace />} />
    <Route path="/swipe" element={<SwipeDeck />} />
    <Route path="/dossiers" element={<FairPlayAppealPortal />} />
    <Route path="/dossier/:playerID" element={<DossierView />} />
    <Route path="/gallery" element={<PhotoGalleryLayout />} />
    <Route path="/people" element={<PeopleLayout people={SMART_PEOPLE} />}>
      <Route index element={<DirectoryWelcome />} />
      <Route path=":id" element={<PersonDetailRoute />} />
    </Route>
    <Route path="/validation" element={<FormPage />} />
    <Route path="*" element={<AppNotFound />} />
  </Routes>;
}

