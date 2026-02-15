import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import ProposalListPage from './ProposalListPage';
import SolarProposalForm from './SolarProposalForm';
import ProposalDetailPage from './ProposalDetailPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Home - Proposal List */}
        <Route path="/" element={<ProposalListPage />} />

        {/* Create new proposal */}
        <Route path="/create" element={<SolarProposalForm />} />

        {/* Edit existing proposal */}
        <Route path="/edit/:id" element={<SolarProposalForm />} />

        {/* View proposal detail/preview */}
        <Route path="/proposal/:id" element={<ProposalDetailPage />} />

        {/* Redirect any unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
