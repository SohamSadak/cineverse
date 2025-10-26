import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import './Home.css'; // We will create this file

const Home = () => {
  // State to store the list of movies
  const [popularMovies, setPopularMovies] = useState([]);
  // State to handle loading
  const [isLoading, setIsLoading] = useState(true);
  // State to handle potential errors
  const [error, setError] = useState(null);

  // Get the API key from the .env file
  const apiKey = process.env.REACT_APP_TMDB_API_KEY;

  // Function to fetch popular movies
  const fetchPopularMovies = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`
      );
      // Save the movie results to our state
      setPopularMovies(response.data.results);
      setIsLoading(false); // Data is loaded
    } catch (err) {
      setError(err.message); // Save the error message
      setIsLoading(false); // Stop loading even if there's an error
    }
  };

  // useEffect runs once when the component mounts (due to the empty array [])
  useEffect(() => {
    fetchPopularMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // The empty array means this effect runs only once

  // --- Render logic ---

  if (isLoading) {
    return <div className="loading-spinner">Loading movies...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="home-container">
      <h1>Popular Movies</h1>
      <div className="movie-grid">
        {/* Map over the popularMovies array and render a MovieCard for each one */}
        {popularMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;