import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'; // New hook!
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import '../pages/Home.css'; // Reuse home styles

const Search = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const query = searchParams.get('q'); // Gets ?q= search term from URL
  const apiKey = process.env.REACT_APP_TMDB_API_KEY;

  useEffect(() => {
    if (query) {
      setIsLoading(true);
      axios
        .get(
          `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`
        )
        .then((response) => {
          setResults(response.data.results);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setIsLoading(false);
        });
    }
  }, [query, apiKey]); // Re-run search if query changes

  return (
    <div className="home-container">
      <h1>Search Results for "{query}"</h1>
      {isLoading ? (
        <div className="loading-spinner">Loading...</div>
      ) : results.length > 0 ? (
        <div className="movie-grid">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="empty-watchlist-message">No movies found.</p>
      )}
    </div>
  );
};

export default Search;