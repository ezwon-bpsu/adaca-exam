import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/dashboard';
import PatientsPage from './pages/patients';

function Router() {
  return (
    <Routes>
      {/* Dashboard Routes */}
      <Route path="/" element={<DashboardPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/patients" element={<PatientsPage />} />
    </Routes>
  );
}

export default Router;
