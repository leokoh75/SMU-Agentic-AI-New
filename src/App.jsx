import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ResourceManager from './pages/ResourceManager';
import Workspace from './pages/Workspace';
import ConflictCenter from './pages/ConflictCenter';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="resource-manager" element={<ResourceManager />} />
          <Route path="workspace" element={<Workspace />} />
          <Route path="conflict-center" element={<ConflictCenter />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
