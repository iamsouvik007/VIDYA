import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';
import LearningHubPage from './pages/LearningHubPage';
import WorkspacePage from './pages/WorkspacePage';
import LockedSubjectPage from './pages/LockedSubjectPage';
import { isSubjectUnlocked } from './data/subjectsCatalog';

function SubjectRouteGuard() {
  const { subjectSlug } = useParams<{ subjectSlug: string }>();
  if (isSubjectUnlocked(subjectSlug)) {
    return <WorkspacePage />;
  }
  return <LockedSubjectPage />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* State B: Global Subject Selection Hub */}
        <Route path="/learn" element={<LearningHubPage />} />
        <Route path="/dashboard/learn" element={<LearningHubPage />} />

        {/* State C: Dedicated Operating Systems Study Workspace + OS-only route guards */}
        <Route path="/learn/operating-systems" element={<WorkspacePage />} />
        <Route path="/learn/operating-systems/quest/:moduleId" element={<WorkspacePage />} />
        <Route path="/learn/os" element={<WorkspacePage />} />
        <Route path="/learn/os/quest/:moduleId" element={<WorkspacePage />} />
        <Route path="/learn/:subjectSlug" element={<SubjectRouteGuard />} />
        <Route path="/dashboard/learn/:subjectSlug" element={<SubjectRouteGuard />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
