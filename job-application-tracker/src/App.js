import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/JobContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AddJob from './components/AddJob';
import JobDetails from './components/JobDetails';

function App() {
  return (
    <JobProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddJob />} />
            <Route path="/job/:id" element={<JobDetails />} />
          </Routes>
        </Layout>
      </Router>
    </JobProvider>
  );
}

export default App;