import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent page reload
    if (searchTerm.trim()) {
      // Navigate to the search page with the query
      navigate(`/search?q=${searchTerm}`);
      setSearchTerm(''); // Clear the input after search
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">
          CineVerse 🍿
        </Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/watchlist">Watchlist</Link>
        </div>
      </div>
      
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          className="search-input"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </nav>
  );
};

export default Navbar;