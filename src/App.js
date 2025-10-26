import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';

// Import Components
import Navbar from './components/Navbar';

// 1. IMPORT THE PROVIDER
import { WatchlistProvider } from './context/WatchlistContext';

import './App.css';
// ... other imports
import Search from './pages/Search'; // 1. Import Search

function App() {
  return (
    <WatchlistProvider>
      <Router>
        <Navbar />
        <div className="container" style={{ padding: '1rem 2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="/search" element={<Search />} /> {/* 2. Add this route */}
          </Routes>
        </div>
      </Router>
    </WatchlistProvider>
  );
}
export default App;