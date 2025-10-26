import React from 'react';
import { Link } from 'react-router-dom';
import './MovieCard.css'; // We will create this file

const MovieCard = ({ movie }) => {
  // TMDB provides image paths. We need to build the full URL.
  const posterPath = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'; // A fallback image

  return (
    // Link the entire card to the movie's details page
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <img src={posterPath} alt={movie.title} />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <span className="movie-rating">⭐️ {movie.vote_average.toFixed(1)}</span>
      </div>
    </Link>
  );
};

export default MovieCard;