import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { LiveRoom } from './pages/LiveRoom';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import { MaterialView } from './pages/MaterialView';
import { LiveProvider } from './context/LiveContext';

function App() {
  return (
    <LiveProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live/:id" element={<LiveRoom />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/material/:id" element={<MaterialView />} />
        </Routes>
      </Router>
    </LiveProvider>
  );
}

export default App;
