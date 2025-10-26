import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './MovieDetails.css';
import { useWatchlist } from '../context/WatchlistContext'; // 1. IMPORT THE HOOK

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. GET THE CONTEXT FUNCTIONS
  const { addMovieToWatchlist, removeMovieFromWatchlist, isMovieInWatchlist } =
    useWatchlist();

  const apiKey = process.env.REACT_APP_TMDB_API_KEY;

  // Function to fetch details for a single movie
  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US`
      );
      setMovie(response.data);
      setIsLoading(false);
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  // Run the fetch function once when the component mounts or when the 'id' changes
  useEffect(() => {
    fetchMovieDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // --- Render logic ---

  if (isLoading) {
    return <div className="loading-spinner">Loading details...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  if (!movie) {
    return null;
  }

  // Build image URLs
  const backdropPath = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterPath = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  // Format data
  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const genres = movie.genres.map((genre) => genre.name).join(', ');

  // 3. CHECK IF THIS MOVIE IS ALREADY IN THE WATCHLIST
  const movieIsInWatchlist = isMovieInWatchlist(movie.id);

  const handleToggleWatchlist = () => {
    if (movieIsInWatchlist) {
      removeMovieFromWatchlist(movie.id);
    } else {
      // We pass the whole 'movie' object to be added
      addMovieToWatchlist(movie);
    }
  };

  return (
    <div className="movie-details-container">
      {/* Backdrop Image */}
      <div
        className="backdrop-image"
        style={{ backgroundImage: `url(${backdropPath})` }}
      ></div>

      <div className="movie-content">
        <img
          className="movie-details-poster"
          src={posterPath}
          alt={movie.title}
        />
        <div className="movie-details-info">
          <h1 className="movie-details-title">
            {movie.title} ({releaseYear})
          </h1>
          <p className="movie-details-genres">{genres}</p>
          <p className="movie-details-rating">⭐️ {rating}</p>

          {/* --- THE BUTTON --- */}
          <button className="watchlist-btn" onClick={handleToggleWatchlist}>
            {movieIsInWatchlist
              ? 'Remove from Watchlist'
              : 'Add to Watchlist'}
          </button>
          {/* --- END OF BUTTON --- */}

          <h2>Overview</h2>
          <p className="movie-details-overview">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;