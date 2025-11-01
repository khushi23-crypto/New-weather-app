import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CityDetail from './components/CityDetail';
import ToggleUnit from './components/ToggleUnit';
import './App.css';

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/" className="brand">WeatherDash</Link>
        <div className="nav-right">
          <ToggleUnit />
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/city/:lat/:lon/:name" element={<CityDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
